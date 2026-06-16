const express = require('express');
const path = require('path');
const fs = require('fs-extra');
const multer = require('multer');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const OpenAI = require('openai');
const { v4: uuidv4 } = require('uuid');

dotenv.config();

const upload = multer({ dest: path.join(__dirname, 'uploads') });

const DATA_FOLDER = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_FOLDER, 'users.json');
const NOTES_FILE = path.join(DATA_FOLDER, 'notes.json');
const GROUPS_FILE = path.join(DATA_FOLDER, 'groups.json');
const CHATS_FILE = path.join(DATA_FOLDER, 'chats.json');
const PROGRESS_FILE = path.join(DATA_FOLDER, 'progress.json');
const MARKETPLACE_FILE = path.join(DATA_FOLDER, 'marketplace.json');

const ensureData = async () => {
  await fs.ensureDir(DATA_FOLDER);
  await fs.ensureFile(USERS_FILE);
  await fs.ensureFile(NOTES_FILE);
  await fs.ensureFile(GROUPS_FILE);
  await fs.ensureFile(CHATS_FILE);
  await fs.ensureFile(PROGRESS_FILE);
  await fs.ensureFile(MARKETPLACE_FILE);
  const defaults = [
    { file: USERS_FILE, value: [] },
    { file: NOTES_FILE, value: [] },
    { file: GROUPS_FILE, value: [] },
    { file: CHATS_FILE, value: [] },
    { file: PROGRESS_FILE, value: [] },
    { file: MARKETPLACE_FILE, value: [] }
  ];
  for (const item of defaults) {
    const content = await fs.readFile(item.file, 'utf8');
    if (!content.trim()) {
      await fs.writeJson(item.file, item.value, { spaces: 2 });
    }
  }
};

const loadJson = async (file) => {
  try {
    return await fs.readJson(file);
  } catch (err) {
    return [];
  }
};

const saveJson = async (file, data) => fs.writeJson(file, data, { spaces: 2 });

const getFileText = async (filePath, fileMeta = {}) => {
  try {
    const data = await fs.readFile(filePath);
    const buffer = Buffer.from(data);
    const textSignature = buffer.slice(0, 5).toString('utf8');
    const isPdfBuffer = textSignature === '%PDF-';
    const isDocxBuffer = buffer.slice(0, 2).toString('utf8') === 'PK';
    let extension = path.extname(filePath).toLowerCase();
    if (!extension && fileMeta.originalname) {
      extension = path.extname(fileMeta.originalname).toLowerCase();
    }
    if (!extension && fileMeta.mimetype) {
      if (fileMeta.mimetype === 'application/pdf') extension = '.pdf';
      if (fileMeta.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') extension = '.docx';
      if (fileMeta.mimetype === 'application/msword') extension = '.doc';
      if (fileMeta.mimetype.startsWith('text/')) extension = '.txt';
    }

    if (extension === '.pdf' || isPdfBuffer) {
      const parsed = typeof pdfParse === 'function'
        ? await pdfParse(buffer)
        : await new pdfParse.PDFParse(new Uint8Array(buffer)).getText();
      const text = typeof parsed === 'string'
        ? parsed
        : parsed?.text || parsed?.content || parsed?.textContent || '';
      return text.trim() || null;
    }
    if (extension === '.docx' || isDocxBuffer) {
      const result = await mammoth.extractRawText({ path: filePath });
      return result.value?.trim() || null;
    }
    if (extension === '.doc') {
      return await fs.readFile(filePath, 'utf8').catch(() => null);
    }

    const text = buffer.toString('utf8');
    const hasTooManyNulls = (text.match(/\u0000/g) || []).length > 3;
    if (!hasTooManyNulls && /[\w\s]{20,}/.test(text)) {
      return text.trim();
    }

    return null;
  } catch (err) {
    console.error('getFileText error', err.message || err);
    return null;
  }
};

const updateProgress = async (userId, updates = {}) => {
  const progress = await loadJson(PROGRESS_FILE);
  let record = progress.find((item) => item.userId === userId);
  if (!record) {
    record = {
      userId,
      studyHours: 0,
      notesUploaded: 0,
      quizzesAttempted: 0,
      quizScore: 0,
      streak: 0
    };
    progress.push(record);
  }
  Object.keys(updates).forEach((key) => {
    const value = updates[key];
    if (typeof value === 'number') {
      record[key] = (record[key] || 0) + value;
    } else {
      record[key] = value;
    }
  });
  await saveJson(PROGRESS_FILE, progress);
  return record;
};

const simpleSummarize = (text, style = 'short') => {
  const cleanText = text.replace(/\s+/g, ' ').trim();
  const sentences = cleanText.split(/(?<=[.!?])\s+/);
  const short = sentences.slice(0, 2).join(' ');
  const detailed = sentences.slice(0, 6).join(' ');
  const concepts = sentences.slice(0, 5).map((s, idx) => `${idx + 1}. ${s.substring(0, 80)}`).join('\n');
  if (style === 'detailed') {
    return `Detailed Summary:\n${detailed}\n\nKey Concepts:\n${concepts}`;
  }
  if (style === 'key-concepts') {
    return `Key Concepts:\n${concepts}`;
  }
  return `Short Summary:\n${short}\n\nDetailed Summary:\n${detailed}\n\nKey Concepts:\n${concepts}`;
};

const simpleQuiz = (topic, difficulty = 'Medium') => {
  return `Quiz for ${topic} (${difficulty}):\n\nMCQs:\n1. Which statement best describes ${topic}?\n A. A broad definition\n B. A narrow example\n C. A false assumption\n D. An unrelated idea\nAnswer: A\n\n2. What is the most important application of ${topic}?\n A. A correct use case\n B. An incorrect use case\n C. A general concept\n D. A related topic\nAnswer: A\n\n3. Which factor affects ${topic} most directly?\n A. Primary cause\n B. Secondary cause\n C. Irrelevant element\n D. Opposite effect\nAnswer: A\n\nTrue/False:\n1. ${topic} is used to solve real problems. True\n2. ${topic} never changes with context. False\n\nFill in the Blanks:\n1. The main idea of ${topic} is _______.\n2. To apply ${topic}, you should _______.`;
};

const getOpenAi = () => {
  const key = process.env.OPENAI_API_KEY || process.env.OPENAI_KEY;
  if (!key) {
    console.log('⚠️  OpenAI API key not found. Using fallback summarizer.');
    return null;
  }
  try {
    const config = { apiKey: key };
    // Reroute to OpenRouter if an OpenRouter key is detected
    if (key.startsWith('sk-or-')) {
      config.baseURL = 'https://openrouter.ai/api/v1';
    }
    return new OpenAI(config);
  } catch (err) {
    console.error('OpenAI initialization error:', err.message);
    return null;
  }
};

(async () => {
  await ensureData();
  const server = express();
  server.use(cors({ origin: 'http://localhost:3000', credentials: true }));
  server.use(express.json({ limit: '10mb' }));
  server.use(express.urlencoded({ extended: true }));
  server.use(cookieParser());
  server.use('/uploads', express.static(path.join(__dirname, 'uploads')));

  const getUserByEmail = async (email) => {
    const users = await loadJson(USERS_FILE);
    return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
  };

  server.post('/api/register', async (req, res) => {
    const { name, email, college, semester, password } = req.body;
    const normalizedEmail = (email || '').trim().toLowerCase();
    if (!name || !normalizedEmail || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const users = await loadJson(USERS_FILE);
    if (users.some((user) => user.email.toLowerCase() === normalizedEmail)) {
      return res.status(409).json({ error: 'Account already exists' });
    }
    const newUser = {
      id: uuidv4(),
      name: name.trim(),
      email: normalizedEmail,
      college: college.trim(),
      semester: semester.trim(),
      password: password.trim(),
      role: 'student',
      createdAt: new Date().toISOString(),
      avatar: null,
      xp: 1200,
      streak: 7,
      badges: ['Consistent Student'],
      stats: {
        notesUploaded: 0,
        quizzesAttempted: 0,
        quizScore: 0,
        studyHours: 0
      }
    };
    users.push(newUser);
    await saveJson(USERS_FILE, users);
    res.json({ user: newUser });
  });

  server.post('/api/login', async (req, res) => {
    const email = (req.body.email || '').trim().toLowerCase();
    const password = (req.body.password || '').trim();
    const user = await getUserByEmail(email);
    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Invalid credentials. Please register or use the correct password.' });
    }
    res.json({ user });
  });

  server.get('/api/users', async (req, res) => {
    const users = await loadJson(USERS_FILE);
    res.json({ users });
  });

  server.post('/api/profile', async (req, res) => {
    const { id, name, college, semester } = req.body;
    const users = await loadJson(USERS_FILE);
    const user = users.find((item) => item.id === id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    user.name = name || user.name;
    user.college = college || user.college;
    user.semester = semester || user.semester;
    await saveJson(USERS_FILE, users);
    res.json({ user });
  });

  server.get('/api/notes', async (req, res) => {
    const notes = await loadJson(NOTES_FILE);
    res.json({ notes });
  });

  server.post('/api/notes/upload', upload.single('file'), async (req, res) => {
    const { title, folder, ownerId, type, content } = req.body;
    const file = req.file;
    if (!file || !ownerId) return res.status(400).json({ error: 'Missing upload data' });

    let noteContent = content || null;
    if (!noteContent && file) {
      noteContent = await getFileText(file.path, file);
    }

    const notes = await loadJson(NOTES_FILE);
    const note = {
      id: uuidv4(),
      ownerId,
      title: title || file.originalname,
      folder: folder || 'General',
      type: type || file.mimetype,
      url: `/uploads/${file.filename}`,
      filename: file.originalname,
      content: noteContent || null,
      createdAt: new Date().toISOString()
    };
    notes.push(note);
    await saveJson(NOTES_FILE, notes);
    const progress = await loadJson(PROGRESS_FILE);
    const userProgress = progress.find((item) => item.userId === ownerId);
    if (userProgress) {
      userProgress.notesUploaded += 1;
    } else {
      progress.push({ userId: ownerId, studyHours: 0, notesUploaded: 1, quizzesAttempted: 0, quizScore: 0, streak: 1 });
    }
    await saveJson(PROGRESS_FILE, progress);
    res.json({ note });
  });

  server.delete('/api/notes/:id', async (req, res) => {
    const id = req.params.id;
    const notes = await loadJson(NOTES_FILE);
    const note = notes.find((item) => item.id === id);
    if (!note) return res.status(404).json({ error: 'Note not found' });
    const uploadPath = path.join(__dirname, note.url.replace(/^\//, ''));
    await fs.remove(uploadPath);
    await saveJson(NOTES_FILE, notes.filter((item) => item.id !== id));
    res.json({ success: true });
  });

  server.post('/api/ai/summary', async (req, res) => {
    const { text, noteId, summaryType = 'short', userId } = req.body;
    let sourceText = text;
    if (!sourceText && noteId) {
      const notes = await loadJson(NOTES_FILE);
      const note = notes.find((item) => item.id === noteId);
      if (note) {
        const isRawPdf = typeof note.content === 'string' && note.content.includes('%PDF-');
        if ((!note.content || isRawPdf) && note.url) {
          const filePath = path.join(__dirname, note.url.replace(/^\//, ''));
          const extracted = await getFileText(filePath, { originalname: note.filename, mimetype: note.type });
          if (extracted) {
            note.content = extracted;
            await saveJson(NOTES_FILE, notes);
          }
        }
        sourceText = note.content || note.title || '';
      }
    }
    if (!sourceText) {
      return res.status(400).json({ error: 'Please add text or select a note with readable content.' });
    }
    const client = getOpenAi();
    if (client) {
      try {
        const prompt = `You are an AI study assistant. Create a premium study summary from the following text. Include short summary, detailed summary, key concepts, important points, revision notes, and exam preparation notes.`;
        const completion = await client.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: 'A friendly AI tutor for students in a modern collaborative platform.' },
            { role: 'user', content: `${prompt}\n\nSummary style: ${summaryType}\n\n${sourceText}` }
          ],
          max_tokens: 650,
          temperature: 0.7
        });
        const output = completion.choices[0]?.message?.content || '';
        if (userId) await updateProgress(userId, { studyHours: 0.08 });
        return res.json({ output });
      } catch (error) {
        console.error('OpenAI summary error', error.message || error);
        return res.status(502).json({ error: 'OpenAI summary request failed. Please try again later.' });
      }
    }
    const fallback = simpleSummarize(sourceText, summaryType);
    if (userId) await updateProgress(userId, { studyHours: 0.08 });
    res.json({ output: `OpenAI API key not configured. Using local summary generator.\n\n${fallback}` });
  });

  server.post('/api/ai/quiz', async (req, res) => {
    const { topic, level = 'Medium', noteId, userId } = req.body;
    let quizTopic = topic;
    if (!quizTopic && noteId) {
      const notes = await loadJson(NOTES_FILE);
      const note = notes.find((item) => item.id === noteId);
      quizTopic = note?.title || note?.content?.slice(0, 120) || 'study topic';
      if (note && !note.content && note.url) {
        const filePath = path.join(__dirname, note.url.replace(/^\//, ''));
        const extracted = await getFileText(filePath, { originalname: note.filename, mimetype: note.type });
        if (extracted) {
          note.content = extracted;
          await saveJson(NOTES_FILE, notes);
          quizTopic = note.title || extracted.slice(0, 120);
        }
      }
    }
    if (!quizTopic) {
      return res.status(400).json({ error: 'Please provide a topic or select an uploaded note for quiz generation.' });
    }
    const client = getOpenAi();
    if (client) {
      try {
        const prompt = `Create a ${level} quiz for the following study topic. Provide 3 MCQs, 2 True/False, and 2 Fill in the Blanks. Show correct answers and short feedback.`;
        const completion = await client.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: 'You are an AI educator helping students with quizzes and explanations.' },
            { role: 'user', content: `${prompt}\n\nTopic: ${quizTopic}` }
          ],
          max_tokens: 700,
          temperature: 0.7
        });
        const quiz = completion.choices[0]?.message?.content || '';
        if (userId) await updateProgress(userId, { quizzesAttempted: 1, studyHours: 0.1 });
        return res.json({ quiz });
      } catch (error) {
        console.error('OpenAI quiz error', error.message || error);
        return res.status(502).json({ error: 'OpenAI quiz request failed. Please try again later.' });
      }
    }
    if (userId) await updateProgress(userId, { quizzesAttempted: 1, studyHours: 0.1 });
    const fallbackQuiz = simpleQuiz(quizTopic, level);
    res.json({ quiz: `OpenAI API key not configured. Using local quiz generator.\n\n${fallbackQuiz}` });
  });

  server.post('/api/ai/assistant', async (req, res) => {
    const { question, userId } = req.body;
    if (!question) {
      return res.status(400).json({ error: 'Please ask a study question.' });
    }
    const client = getOpenAi();
    if (client) {
      try {
        const completion = await client.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are an AI study assistant that provides practical study tips, summaries, and revision plans for students.' },
            { role: 'user', content: `A student asks: ${question}. Provide a clear study plan, key points, and helpful exam preparation tips based on this question.` }
          ],
          max_tokens: 700,
          temperature: 0.6
        });
        const output = completion.choices[0]?.message?.content || '';
        if (userId) await updateProgress(userId, { studyHours: 0.05 });
        return res.json({ output });
      } catch (error) {
        console.error('OpenAI assistant error', error.message || error);
        return res.status(502).json({ error: 'OpenAI assistant request failed. Please try again later.' });
      }
    }
    if (userId) await updateProgress(userId, { studyHours: 0.05 });
    res.json({ output: `OpenAI API key not configured. Here is a study guide based on your question:\n\n${simpleSummarize(question, 'detailed')}` });
  });

  server.post('/api/progress/log', async (req, res) => {
    const { userId, minutes } = req.body;
    if (!userId || !minutes) return res.status(400).json({ error: 'Missing progress log data' });
    const hours = parseFloat(minutes) / 60;
    const record = await updateProgress(userId, { studyHours: hours });
    res.json({ progress: record });
  });

  server.get('/api/groups', async (req, res) => {
    const groups = await loadJson(GROUPS_FILE);
    res.json({ groups });
  });

  server.post('/api/groups', async (req, res) => {
    const { name, description, ownerId } = req.body;
    if (!name || !ownerId) return res.status(400).json({ error: 'Missing group name' });
    const groups = await loadJson(GROUPS_FILE);
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    const group = {
      id: uuidv4(),
      code,
      name,
      description,
      ownerId,
      members: [ownerId],
      createdAt: new Date().toISOString()
    };
    groups.push(group);
    await saveJson(GROUPS_FILE, groups);
    res.json({ group });
  });

  server.get('/api/marketplace', async (req, res) => {
    const items = await loadJson(MARKETPLACE_FILE);
    res.json({ items });
  });

  server.post('/api/marketplace', async (req, res) => {
    const { title, description, price, type, sellerId, sellerName } = req.body;
    if (!title || !sellerId) return res.status(400).json({ error: 'Missing required marketplace fields' });
    const items = await loadJson(MARKETPLACE_FILE);
    const item = {
      id: uuidv4(),
      title,
      description,
      price: Number(price) || 0,
      type: type || 'Notes',
      sellerId,
      sellerName: sellerName || 'Student',
      createdAt: new Date().toISOString()
    };
    items.push(item);
    await saveJson(MARKETPLACE_FILE, items);
    res.json({ item });
  });

  server.post('/api/groups/join', async (req, res) => {
    const { code, userId } = req.body;
    if (!code || !userId) return res.status(400).json({ error: 'Missing code or user ID' });
    
    const groups = await loadJson(GROUPS_FILE);
    const group = groups.find((g) => g.code === code.toUpperCase() || g.id === code);
    
    if (!group) return res.status(404).json({ error: 'Invalid shareable code.' });
    
    if (!group.members) group.members = [];
    if (!group.members.includes(userId)) {
      group.members.push(userId);
      await saveJson(GROUPS_FILE, groups);
    }
    res.json({ group });
  });

  server.post('/api/chat', async (req, res) => {
    const { groupId, sender, message } = req.body;
    if (!groupId || !sender || !message) return res.status(400).json({ error: 'Missing chat data' });
    const chats = await loadJson(CHATS_FILE);
    const entry = { id: uuidv4(), groupId, sender, message, createdAt: new Date().toISOString() };
    chats.push(entry);
    await saveJson(CHATS_FILE, chats);
    res.json({ entry });
  });

  server.get('/api/chat/:groupId', async (req, res) => {
    const groupId = req.params.groupId;
    const chats = await loadJson(CHATS_FILE);
    res.json({ messages: chats.filter((item) => item.groupId === groupId) });
  });

  server.get('/api/progress/:userId', async (req, res) => {
    const progress = await loadJson(PROGRESS_FILE);
    const record = progress.find((item) => item.userId === req.params.userId) || {
      userId: req.params.userId,
      studyHours: 0,
      notesUploaded: 0,
      quizzesAttempted: 0,
      quizScore: 0,
      streak: 0
    };
    res.json({ progress: record });
  });

  server.get('/admin/users', async (req, res) => {
    const users = await loadJson(USERS_FILE);
    res.json({ users });
  });

  const PORT = process.env.PORT || 4000;
  server.listen(PORT, () => {
    console.log(`StudySync backend API ready on http://localhost:${PORT}`);
  });
})();

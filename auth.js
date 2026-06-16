document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const loginMessage = document.getElementById('loginMessage');
  const registerMessage = document.getElementById('registerMessage');

  const createAlert = (text, success = true) => {
    return `<div class="alert" style="background:${success ? 'rgba(22, 163, 74, 0.16)' : 'rgba(220, 38, 38, 0.16)'}; color:${success ? '#a5f3fc' : '#fecaca'};">${text}</div>`;
  };

  if (loginBtn) {
    loginBtn.addEventListener('click', async () => {
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      loginMessage.innerHTML = '<div class="loader"><span></span><span></span><span></span>Authenticating...</div>';
      try {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const result = await response.json();
        if (response.ok) {
          window.localStorage.setItem('studySyncUser', JSON.stringify(result.user));
          window.location.href = '/dashboard';
        } else {
          loginMessage.innerHTML = createAlert(result.error || 'Login failed', false);
        }
      } catch (err) {
        loginMessage.innerHTML = createAlert('Server error. Try again later.', false);
      }
    });
  }

  if (registerBtn) {
    registerBtn.addEventListener('click', async () => {
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const college = document.getElementById('college').value.trim();
      const semester = document.getElementById('semester').value.trim();
      const password = document.getElementById('password').value.trim();
      registerMessage.innerHTML = '<div class="loader"><span></span><span></span><span></span>Registering...</div>';
      try {
        const response = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, college, semester, password })
        });
        const result = await response.json();
        if (response.ok) {
          window.localStorage.setItem('studySyncUser', JSON.stringify(result.user));
          window.location.href = '/dashboard';
        } else {
          registerMessage.innerHTML = createAlert(result.error || 'Registration failed', false);
        }
      } catch (err) {
        registerMessage.innerHTML = createAlert('Server error. Try again later.', false);
      }
    });
  }
});

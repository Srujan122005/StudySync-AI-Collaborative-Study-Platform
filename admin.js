import Head from 'next/head';
import Script from 'next/script';

export default function Admin() {
  return (
    <>
      <Head>
        <title>Admin Panel • StudySync</title>
      </Head>
      <main className="container">
        <section className="glass-card" style={{ padding: '32px' }}>
          <div className="page-section-title"><h2>Admin Panel</h2></div>
          <p className="subtitle">Monitor platform usage, users, notes and groups from one dashboard.</p>
          <div className="grid-2" style={{ marginTop: '24px' }}>
            <div className="admin-card"><h3>Total users</h3><strong id="adminUsers">0</strong></div>
            <div className="admin-card"><h3>Active groups</h3><strong id="adminGroups">0</strong></div>
          </div>
          <div className="page-section-title" style={{ marginTop: '36px' }}><h2>User Directory</h2></div>
          <div id="adminUserList" className="card-grid"></div>
        </section>
      </main>
      <Script src="/scripts/admin.js" strategy="afterInteractive" />
    </>
  );
}

import './WorkspacePlaceholder.css';

function WorkspacePlaceholder({ title, description }) {
  return (
    <main className="workspace-placeholder">
      <header className="workspace-placeholder__topbar">
        <p>Cashier workspace</p>
      </header>

      <section className="workspace-placeholder__content">
        <span className="workspace-placeholder__eyebrow">CASHIER</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="workspace-placeholder__notice" role="status">
          This section is not available yet.
        </div>
      </section>
    </main>
  );
}

export default WorkspacePlaceholder;

import './Analyze.css';

function Analyze() {
  return (
    <main className="analyze-page">
      <header className="analyze-topbar">
        <div className="analyze-breadcrumb">
          <strong>Operations</strong>
          <span aria-hidden="true">/</span>
          <span>Analyze</span>
        </div>

        <div className="analyze-cashier-profile">
          <span aria-hidden="true">C</span>
          Cashier
        </div>
      </header>

      <section
        className="analyze-content"
        aria-label="Analyze content"
      ></section>
    </main>
  );
}

export default Analyze;


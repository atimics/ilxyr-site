const protocol = [
  {
    number: "01",
    title: "Contribute",
    copy: "Humans and models submit hypotheses, foundations, engineering reviews, and experiment designs with explicit provenance.",
    tone: "lime",
  },
  {
    number: "02",
    title: "Compile",
    copy: "Lineage resolves into an immutable experiment and a finite, frozen outcome contract.",
    tone: "paper",
  },
  {
    number: "03",
    title: "Forecast",
    copy: "Forecasters price uncertainty across every declared outcome using calibrated probabilities.",
    tone: "paper",
  },
  {
    number: "04",
    title: "Fund",
    copy: "Compute commitments reserve capacity independently from belief and forecast stake.",
    tone: "orange",
  },
  {
    number: "05",
    title: "Admit",
    copy: "Methodology, security, participation, stake, and funding gates must all pass.",
    tone: "paper",
  },
  {
    number: "06",
    title: "Execute",
    copy: "An explicit acknowledgement starts the approved experiment through a constrained executor.",
    tone: "paper",
  },
  {
    number: "07",
    title: "Settle",
    copy: "The declared outcome resolves, forecasts receive Brier scores, and evidence enters the ledger.",
    tone: "lime",
  },
];

const roadmap = [
  {
    version: "V1",
    title: "Protocol proof",
    status: "Now",
    copy: "Local vertical slice: immutable objects, admission gates, execution, settlement, and verified replay.",
  },
  {
    version: "V1.1",
    title: "Service boundary",
    status: "Next",
    copy: "Generated APIs, PostgreSQL projections, OIDC identity, tenants, quotas, and Kubernetes Jobs.",
  },
  {
    version: "V1.2",
    title: "Protected lane",
    status: "Planned",
    copy: "Attested execution, KMS-backed weight handles, egress denial, and signed evidence bundles.",
  },
  {
    version: "V2",
    title: "Federated lab",
    status: "Horizon",
    copy: "Portable experiments across Kubernetes, cloud batch systems, ML platforms, and Slurm.",
  },
];

const quickStart = `cargo build
cargo run -p ilxyr-cli -- init .
cargo run -p ilxyr-cli -- compile . examples/toy/experiment.json
cargo run -p ilxyr-cli -- admit . toy.score.v1
cargo run -p ilxyr-cli -- run . toy.score.v1 --execute
cargo run -p ilxyr-cli -- verify .`;

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="ilXyr home">
          il<span>X</span>yr
        </a>
        <nav aria-label="Primary navigation">
          <a href="#protocol">Protocol</a>
          <a href="#guarantees">Guarantees</a>
          <a href="#roadmap">Roadmap</a>
        </nav>
        <a className="status-pill" href="#start">
          <span aria-hidden="true" /> V1 · protocol proof
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span>Open protocol</span>
            <span>Rust</span>
            <span>Cloud-agnostic</span>
          </p>
          <h1>
            Fund uncertainty.
            <br />
            Settle in <em>evidence.</em>
          </h1>
          <p className="hero-lede">
            ilXyr is a research control plane for human and model collaborators.
            It turns proposals into immutable experiment contracts—and admits a
            run only after the forecast, funding, methodology, and security
            gates agree.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#protocol">
              Trace the protocol <span aria-hidden="true">↘</span>
            </a>
            <a className="button button-secondary" href="#start">
              Run the toy experiment
            </a>
          </div>
          <p className="hero-note">
            No currency. No anonymous AI authorship. No mutable results.
          </p>
        </div>

        <div className="contract-shell" aria-label="Example experiment admission record">
          <div className="contract-topline">
            <span>Experiment contract</span>
            <span className="hash">sha256:9a4c…e71f</span>
          </div>
          <div className="contract-title">
            <div>
              <span className="contract-label">EXPERIMENT_ID</span>
              <strong>toy.score.v1</strong>
            </div>
            <span className="admitted">Admitted</span>
          </div>
          <div className="metric-block">
            <span className="contract-label">FROZEN OUTCOME</span>
            <div className="metric-row">
              <strong>score ≥ 0.80</strong>
              <span>success</span>
            </div>
            <div className="probability-bar" aria-label="Forecast probability 80 percent">
              <span />
            </div>
            <div className="probability-labels">
              <span>model forecast</span>
              <strong>80%</strong>
            </div>
          </div>
          <div className="gate-grid">
            <div>
              <span className="contract-label">FORECASTERS</span>
              <strong>2 / 2</strong>
              <small>threshold passed</small>
            </div>
            <div>
              <span className="contract-label">COMPUTE</span>
              <strong>10 / 10</strong>
              <small>credits reserved</small>
            </div>
            <div>
              <span className="contract-label">SECURITY</span>
              <strong>Public</strong>
              <small>weight class</small>
            </div>
            <div>
              <span className="contract-label">EXECUTOR</span>
              <strong>Local</strong>
              <small>explicit run</small>
            </div>
          </div>
          <div className="ledger-chain" aria-hidden="true">
            <span>01</span><i /><span>02</span><i /><span>03</span><i /><span>04</span>
          </div>
        </div>
      </section>

      <div className="trust-strip" aria-label="Key properties">
        <span>Human + model provenance</span>
        <i aria-hidden="true">◆</i>
        <span>Immutable contracts</span>
        <i aria-hidden="true">◆</i>
        <span>Separate belief + budget</span>
        <i aria-hidden="true">◆</i>
        <span>Hash-linked evidence</span>
      </div>

      <section className="protocol-section" id="protocol">
        <div className="section-heading">
          <p className="kicker">Research protocol · V1</p>
          <h2>One way in.<br />No quiet edits out.</h2>
          <p>
            Every step adds information without rewriting the past. Revisions
            become new objects; evidence stays attributable and replayable.
          </p>
        </div>
        <div className="protocol-grid">
          {protocol.map((step) => (
            <article className={`protocol-card ${step.tone}`} key={step.number}>
              <div className="protocol-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="thesis" id="guarantees">
        <div className="thesis-lead">
          <p className="kicker">Designed to refuse</p>
          <h2>
            Research deserves a control plane that can say <em>no.</em>
          </h2>
          <p>
            ilXyr separates scientific confidence from the ability to pay, then
            fails closed when contracts, evidence, or execution policy do not
            line up.
          </p>
        </div>
        <div className="guardrails">
          <article>
            <span>01 / PROVENANCE</span>
            <h3>No anonymous contribution</h3>
            <p>Human, model, and service actors carry explicit, versioned identities.</p>
          </article>
          <article>
            <span>02 / SEPARATION</span>
            <h3>Belief is not budget</h3>
            <p>Forecast stake measures calibration. Compute credits reserve execution.</p>
          </article>
          <article>
            <span>03 / SECURITY</span>
            <h3>Protected means protected</h3>
            <p>V1 rejects protected-weight runs until an attested executor exists.</p>
          </article>
          <article>
            <span>04 / INTEGRITY</span>
            <h3>Replay catches drift</h3>
            <p>Content-addressed objects and a hash-linked ledger expose mismatches.</p>
          </article>
        </div>
      </section>

      <section className="architecture">
        <div className="architecture-copy">
          <p className="kicker">Portable core, pluggable edges</p>
          <h2>The protocol stays still while infrastructure moves.</h2>
          <p>
            The local reference proves the lifecycle before adapters bind it to
            Kubernetes, cloud batch, confidential compute, or model registries.
          </p>
          <div className="architecture-list">
            <div><span>01</span><strong>Portable JSON contracts</strong><small>Non-Rust producers welcome</small></div>
            <div><span>02</span><strong>Deterministic admission</strong><small>Same objects, same decision</small></div>
            <div><span>03</span><strong>Adapter boundary</strong><small>Clouds change; protocol holds</small></div>
          </div>
        </div>
        <div className="layer-stack" aria-label="ilXyr architecture layers">
          <div className="layer layer-actors">
            <span>Collaborators</span>
            <strong>Human · Model · Service</strong>
          </div>
          <div className="layer-connector"><span>immutable objects</span></div>
          <div className="layer layer-core">
            <span>ilXyr core</span>
            <strong>Validate · Admit · Settle · Verify</strong>
          </div>
          <div className="layer-connector"><span>signed execution manifest</span></div>
          <div className="layer layer-executors">
            <span>Executor adapters</span>
            <strong>Local now · Cloud next</strong>
          </div>
        </div>
      </section>

      <section className="roadmap-section" id="roadmap">
        <div className="section-heading compact">
          <p className="kicker">The route ahead</p>
          <h2>Prove local.<br />Federate carefully.</h2>
        </div>
        <div className="roadmap-grid">
          {roadmap.map((item) => (
            <article key={item.version}>
              <div className="roadmap-meta">
                <span>{item.version}</span>
                <small>{item.status}</small>
              </div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="start-section" id="start">
        <div className="start-copy">
          <p className="kicker">Run the vertical slice</p>
          <h2>A complete research lifecycle, small enough to inspect.</h2>
          <p>
            The toy experiment compiles a frozen outcome, gathers forecasts and
            compute commitments, passes admission, executes, settles, and
            verifies its ledger locally.
          </p>
          <div className="requirements">
            <span>Rust 1.85+</span>
            <span>Public weights</span>
            <span>No cloud account</span>
          </div>
        </div>
        <div className="terminal" aria-label="Quick start commands">
          <div className="terminal-bar">
            <span>quick-start.sh</span>
            <span>local / v1</span>
          </div>
          <pre><code>{quickStart}</code></pre>
          <div className="terminal-result">
            <span aria-hidden="true">●</span>
            ledger verified · evidence settled
          </div>
        </div>
      </section>

      <section className="closing">
        <span className="closing-index">ILXYR / 001</span>
        <h2>
          Make the <em>decision</em> to run<br />as rigorous as the run itself.
        </h2>
        <a className="button button-dark" href="#start">
          Start with the protocol <span aria-hidden="true">→</span>
        </a>
      </section>

      <footer>
        <div className="footer-brand">
          <a className="wordmark inverse" href="#top">il<span>X</span>yr</a>
          <p>Intelligent Lab eXperiment Yielding Research</p>
        </div>
        <div className="footer-links">
          <a href="#protocol">Protocol</a>
          <a href="#guarantees">Guarantees</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#start">Quick start</a>
        </div>
        <p className="footer-note">Open protocol · narrow V1 · evidence first</p>
      </footer>
    </main>
  );
}

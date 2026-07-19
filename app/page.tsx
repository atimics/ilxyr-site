const experiments = [
  {
    id: "TOY-001",
    family: "Protocol proof",
    title: "Funded score lifecycle",
    status: "Complete",
    statusClass: "complete",
    summary:
      "The inspectable vertical slice: lineage, frozen outcomes, forecasts, funding, admission, execution, evidence, settlement, and replay.",
    facts: ["Promoted lane", "2 forecasters", "score 0.82"],
  },
  {
    id: "SOL-RETRO-001",
    family: "Solomon",
    title: "Integer successor v2",
    status: "Grounded",
    statusClass: "grounded",
    summary:
      "A fresh checkout of the remote-advertised commit replayed the frozen headline with an exact source-snapshot attestation. NSRL access remains private.",
    facts: ["5,896 targets", "25,347,655 millibits", "0 zero-probability windows"],
  },
  {
    id: "ZERO-Q22R-002",
    family: "Zero",
    title: "Q2.2-R seed 2",
    status: "Grounded",
    statusClass: "grounded",
    summary:
      "The selected model is public and hash-pinned. A fresh-checkout deterministic replay registered seed-2 evidence without claiming family promotion.",
    facts: ["97.6% exact requests", "1.919% replay regression", "1 of 3 seeds passed"],
  },
  {
    id: "ZERO-Q22R-ALL",
    family: "Zero",
    title: "Q2.2-R family decision",
    status: "Grounded no-go",
    statusClass: "blocked",
    summary:
      "All three declared seeds completed. Seeds 1 and 3 crossed the frozen replay stop and still missed four quantity gates, so ZERO.4 is not promoted.",
    facts: ["1 go · 2 no-go", "0 failed-seed promotion evals", "ZERO.3 remains current"],
  },
  {
    id: "SHARED-Q22R-001",
    family: "Cross-family",
    title: "First shared quantity task",
    status: "Waiting",
    statusClass: "waiting",
    summary:
      "The contract type is implemented. Freezing the real task waits on dataset hashes and a Solomon-compatible encoding and verifier.",
    facts: ["contract ready", "data binding pending", "verifier pending"],
  },
];

const protocol = [
  {
    number: "01",
    title: "Propose",
    copy: "Submit the claim, mathematical foundation, independent engineering review, and experiment design with versioned attribution.",
    tone: "lime",
  },
  {
    number: "02",
    title: "Freeze",
    copy: "Compile lineage, data handles, seeds, metrics, execution limits, and a finite outcome space into one immutable contract.",
    tone: "paper",
  },
  {
    number: "03",
    title: "Forecast",
    copy: "Independent forecasters price every declared outcome. Belief remains separate from the compute budget.",
    tone: "paper",
  },
  {
    number: "04",
    title: "Allocate",
    copy: "A signed epoch policy ranks experiments by resolution-weighted disagreement per compute credit.",
    tone: "orange",
  },
  {
    number: "05",
    title: "Execute",
    copy: "Methodology, security, role separation, exact arguments, and budget caps must pass before process creation.",
    tone: "paper",
  },
  {
    number: "06",
    title: "Settle",
    copy: "Resolve exactly one frozen outcome, score forecasts, update calibration, and append authority-bearing evidence.",
    tone: "lime",
  },
];

const runbook = [
  {
    number: "01",
    title: "Name the claim",
    copy: "One new falsifiable sentence, one baseline, and one primary metric. Q2.2-R is closed; a follow-up must be separately preregistered.",
  },
  {
    number: "02",
    title: "Bind the surface",
    copy: "Freeze the dataset and eval-set hashes, model lineage, encoding, verifier, seeds, and exact metric definitions.",
  },
  {
    number: "03",
    title: "Close the roles",
    copy: "Designate proposer and reviewer, collect independent forecasts, then close inputs before allocation or execution.",
  },
  {
    number: "04",
    title: "Sign the boundary",
    copy: "Approve executable, arguments, network policy, per-run and epoch caps, baselines, and acknowledgement thresholds.",
  },
  {
    number: "05",
    title: "Run one cycle",
    copy: "The loop driver ensures the frozen objects, allocates, runs inside policy, settles, and returns the verified record.",
  },
];

const roadmap = [
  {
    version: "V1",
    title: "Protocol proof",
    status: "Done",
    copy: "Immutable objects, promoted and sandbox execution, signed policy, settlement, calibration, and ledger verification.",
  },
  {
    version: "V1.1",
    title: "Onboarding + loop",
    status: "Done",
    copy: "Shared tasks, source-attested retro evidence, family adapters, and the idempotent forward loop-cycle driver.",
  },
  {
    version: "EXP-001",
    title: "Faculty/replay follow-up",
    status: "Next",
    copy: "Freeze a new hypothesis for the observed quantity-versus-replay conflict. The completed Q2.2-R no-go cannot be edited or rerun into promotion.",
  },
  {
    version: "V1.2",
    title: "Replication bridge",
    status: "Later",
    copy: "Cross-family replication settlement, evidence-graph edges, provenance-disjoint independence, and promoted-spine status.",
  },
];

const quickStart = `cargo test --workspace --locked
cargo run -p ilxyr-cli -- init .
cargo run -p ilxyr-cli -- shared-task-register . \
  examples/schema/shared-task.json
cargo run -p ilxyr-cli -- retro . \
  examples/schema/retro-registration.json --execute
cargo run -p ilxyr-cli -- verify .`;

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="ilXyr experiment guide home">
          il<span>X</span>yr
        </a>
        <nav aria-label="Primary navigation">
          <a href="#experiments">Experiments</a>
          <a href="#protocol">Protocol</a>
          <a href="#runbook">Runbook</a>
          <a href="#roadmap">Roadmap</a>
        </nav>
        <a className="status-pill" href="#readiness">
          <span aria-hidden="true" /> V1.1 · ready
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span>Experiment guide</span>
            <span>Public ledger</span>
            <span>Fail-closed</span>
          </p>
          <h1>
            Run the claim.
            <br />
            Keep the <em>evidence.</em>
          </h1>
          <p className="hero-lede">
            The bootstrap replications are settled: one Zero seed passed, two
            failed, and the family was not promoted. ilXyr is ready for the first
            forward contract built from that result—not a rewrite of it.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experiments">
              Open the registry <span aria-hidden="true">↘</span>
            </a>
            <a className="button button-secondary" href="#runbook">
              Prepare EXP-001
            </a>
          </div>
          <p className="hero-note">
            A no-go is evidence. The next hypothesis starts with a new contract.
          </p>
        </div>

        <div className="contract-shell" id="readiness" aria-label="Laboratory readiness record">
          <div className="contract-topline">
            <span>Laboratory readiness</span>
            <span className="hash">evidence audit · 2026-07-19</span>
          </div>
          <div className="contract-title">
            <div>
              <span className="contract-label">NEXT RECORD</span>
              <strong>EXP-001</strong>
            </div>
            <span className="admitted">Ready to freeze</span>
          </div>
          <div className="metric-block">
            <span className="contract-label">CONTROL-PLANE STATUS</span>
            <div className="metric-row">
              <strong>27 / 27</strong>
              <span>Rust tests</span>
            </div>
            <div className="probability-bar readiness-bar" aria-label="All control-plane tests pass">
              <span />
            </div>
            <div className="probability-labels">
              <span>MSRV · clippy · schemas · replay</span>
              <strong>green</strong>
            </div>
          </div>
          <div className="gate-grid">
            <div>
              <span className="contract-label">SCHEMAS</span>
              <strong>13</strong>
              <small>strict contracts</small>
            </div>
            <div>
              <span className="contract-label">LOOP</span>
              <strong>Idempotent</strong>
              <small>signed-policy only</small>
            </div>
            <div>
              <span className="contract-label">SOLOMON</span>
              <strong>Grounded</strong>
              <small>source attested</small>
            </div>
            <div>
              <span className="contract-label">ZERO</span>
              <strong>No-go</strong>
              <small>1 / 3 seeds passed</small>
            </div>
          </div>
          <div className="ledger-chain" aria-hidden="true">
            <span>P</span><i /><span>F</span><i /><span>A</span><i /><span>R</span><i /><span>S</span>
          </div>
        </div>
      </section>

      <div className="trust-strip" aria-label="Key properties">
        <span>Immutable contracts</span>
        <i aria-hidden="true">◆</i>
        <span>Signed compute policy</span>
        <i aria-hidden="true">◆</i>
        <span>Independent forecasts</span>
        <i aria-hidden="true">◆</i>
        <span>Source-attested evidence</span>
      </div>

      <section className="guide-section" id="experiments">
        <div className="section-heading">
          <p className="kicker">Experiment registry</p>
          <h2>What ran.<br />What the result permits next.</h2>
          <p>
            Reports, grounded evidence, and forward experiments are different
            states. The registry makes that distinction visible before a result
            reaches the ledger.
          </p>
        </div>
        <div className="experiment-grid">
          {experiments.map((experiment) => (
            <article className="experiment-card" key={experiment.id}>
              <div className="experiment-meta">
                <div>
                  <span>{experiment.id}</span>
                  <small>{experiment.family}</small>
                </div>
                <strong className={`experiment-status ${experiment.statusClass}`}>
                  {experiment.status}
                </strong>
              </div>
              <h3>{experiment.title}</h3>
              <p>{experiment.summary}</p>
              <ul>
                {experiment.facts.map((fact) => <li key={fact}>{fact}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="registry-note">
          <span>Readiness call</span>
          <p>
            The system can run EXP-001 now, but it cannot reopen Q2.2-R. The next
            attempt needs a new claim, baseline, eval surface, outcome contract,
            independent forecasts, and signed epoch budget.
          </p>
        </div>
      </section>

      <section className="protocol-section" id="protocol">
        <div className="section-heading">
          <p className="kicker">Forward protocol</p>
          <h2>One frozen path.<br />No quiet edits out.</h2>
          <p>
            A forward experiment earns forecast risk before execution and settles
            afterward. Each transition adds information without rewriting the past.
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

      <section className="thesis" aria-labelledby="evidence-heading">
        <div className="thesis-lead">
          <p className="kicker">Three evidence lanes</p>
          <h2 id="evidence-heading">
            Same ledger.<br />Different <em>claims.</em>
          </h2>
          <p>
            The lane says what ceremony the result actually passed. Evidence may
            accumulate; its history is never upgraded by relabeling an old record.
          </p>
        </div>
        <div className="guardrails evidence-lanes">
          <article>
            <span>01 / SANDBOX</span>
            <h3>Fast falsification</h3>
            <p>One immutable plan, structural caps, direct execution, and promotion eligibility computed against a signed baseline.</p>
          </article>
          <article>
            <span>02 / PROMOTED</span>
            <h3>Full forward ceremony</h3>
            <p>Lineage, role separation, forecasts, allocation, admission, execution, settlement, and calibration.</p>
          </article>
          <article>
            <span>03 / RETRO</span>
            <h3>Prior claim, replayed</h3>
            <p>Exact source snapshot and deterministic replay. Grounded on success; explicitly never marked forecast-risked.</p>
          </article>
          <article>
            <span>RULE / FAIL CLOSED</span>
            <h3>No artifact, no evidence</h3>
            <p>Missing models, changed commits, malformed metrics, source drift, and ambiguous retries remain terminal without registration.</p>
          </article>
        </div>
      </section>

      <section className="architecture" id="runbook">
        <div className="architecture-copy">
          <p className="kicker">EXP-001 runbook</p>
          <h2>Freeze the science before spending the compute.</h2>
          <p>
            The first real run needs a small, explicit contract—not a larger
            platform. These five decisions are the handoff from “ready” to “run.”
          </p>
        </div>
        <div className="runbook-list" aria-label="First experiment preparation checklist">
          {runbook.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="results-section" aria-labelledby="solomon-heading">
        <div className="results-copy">
          <p className="kicker">Grounded baseline · Solomon</p>
          <h2 id="solomon-heading">One real replay already crossed the boundary.</h2>
          <p>
            The integer-transformer successor replayed from a fresh checkout of
            the remote-advertised commit, attested its exact source snapshot,
            passed its frozen checker, entered the retro lane, and left a
            verifiable five-event ledger trail. The source repository remains
            private rather than publicly cloneable.
          </p>
        </div>
        <div className="result-grid">
          <div><span>Candidate NLL</span><strong>25,347,655</strong><small>millibits</small></div>
          <div><span>Float baseline</span><strong>40,847,697</strong><small>millibits</small></div>
          <div><span>Eval targets</span><strong>5,896</strong><small>full frozen surface</small></div>
          <div><span>Zero-probability</span><strong>0</strong><small>candidate windows</small></div>
        </div>
      </section>

      <section className="results-section" aria-labelledby="zero-heading">
        <div className="results-copy">
          <p className="kicker">Grounded replay · Zero</p>
          <h2 id="zero-heading">The family crossed the evidence boundary—and stopped.</h2>
          <p>
            Seed 2 passed from a public hash-pinned model. Seeds 1 and 3 then ran
            the frozen policy and both produced valid no-go records. The
            published aggregate replayed in a fresh ledger with promotion
            eligibility set to zero; neither failed seed touched its disjoint
            promotion split.
          </p>
        </div>
        <div className="result-grid">
          <div><span>Family decision</span><strong>1 / 3</strong><small>declared seeds passed</small></div>
          <div><span>Seed 1</span><strong>81.8%</strong><small>operation · 2.685% replay</small></div>
          <div><span>Seed 2</span><strong>97.6%</strong><small>operation · 1.919% replay</small></div>
          <div><span>Seed 3</span><strong>76.4%</strong><small>operation · 2.587% replay</small></div>
        </div>
      </section>

      <section className="start-section" id="start">
        <div className="start-copy">
          <p className="kicker">Local audit path</p>
          <h2>Reproduce the protocol before proposing the science.</h2>
          <p>
            Run the verified fixtures first. The real loop uses the same commands
            and object contracts, with a human-signed budget and a new cycle file.
          </p>
          <div className="requirements">
            <span>Rust 1.85+</span>
            <span>Node 22+</span>
            <span>Public weights</span>
          </div>
        </div>
        <div className="terminal" aria-label="Protocol audit commands">
          <div className="terminal-bar">
            <span>audit-v1.1.sh</span>
            <span>local / fail-closed</span>
          </div>
          <pre><code>{quickStart}</code></pre>
          <div className="terminal-result">
            <span aria-hidden="true">●</span>
            ledger verified · source attested
          </div>
        </div>
      </section>

      <section className="roadmap-section" id="roadmap">
        <div className="section-heading compact">
          <p className="kicker">The route ahead</p>
          <h2>Protocol ready.<br />New hypothesis next.</h2>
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

      <section className="closing">
        <span className="closing-index">ILXYR / EXP-001</span>
        <h2>
          The lab kept the no-go.<br />Now choose a new claim worth <em>risking.</em>
        </h2>
        <a className="button button-dark" href="#runbook">
          Prepare the contract <span aria-hidden="true">→</span>
        </a>
      </section>

      <footer>
        <div className="footer-brand">
          <a className="wordmark inverse" href="#top">il<span>X</span>yr</a>
          <p>Intelligent Lab eXperiment Yielding Research</p>
        </div>
        <div className="footer-links">
          <a href="#experiments">Experiments</a>
          <a href="#protocol">Protocol</a>
          <a href="#runbook">Runbook</a>
          <a href="#roadmap">Roadmap</a>
        </div>
        <p className="footer-note">Open protocol · signed policy · evidence first</p>
      </footer>
    </main>
  );
}

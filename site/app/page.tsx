import { Nav, REPO, GitHubMark } from "@/components/Nav";
import { Brand } from "@/components/Logo";
import { HeroStage } from "@/components/HeroStage";
import { CheckReport } from "@/components/CheckReport";
import { Gallery } from "@/components/Gallery";
import { ConnectTabs } from "@/components/ConnectTabs";
import { Outputs } from "@/components/Outputs";

const MARKS = Array.from({ length: 30 }, (_, i) => i);

export default function Home() {
  return (
    <main>
      <section className="mat hero">
        <div className="ruler" aria-hidden="true">{MARKS.map((m) => <span key={m}>{m}</span>)}</div>
        <Nav current="home" />
        <div className="hero-grid">
          <div>
            <h1>Boxes that actually fold.</h1>
            <p className="lede">
              fold-engine draws packaging dielines, folds them in 3D to check every flap and corner,
              and writes cut files for your printer, Cricut or laser. Use it right here, or give it to
              Claude and Codex as a tool.
            </p>
            <div className="ctas">
              <a className="btn btn-kraft" href="/workshop">Open the workshop</a>
              <a className="btn btn-ghost" href="#connect">Use it with your AI</a>
            </div>
            <p className="source">
              Open source under the MIT licence. <a href={REPO}><GitHubMark />kenny516/fold-engine on GitHub</a>
            </p>
          </div>
          <HeroStage />
        </div>
      </section>

      <section className="sheet" aria-labelledby="why">
        <div className="inner why">
          <div>
            <h2 id="why">AI can describe a box. It can’t fold one.</h2>
            <p className="section-lede">
              Ask a language model for a dieline and you get flaps that don’t meet, lids that don’t
              close and walls that pass through each other.
            </p>
            <div className="stat-line" role="img" aria-label="Predicting the folded shape of a pattern: best AI models about 42 percent, human experts 98 percent.">
              <span className="who">Best AI models</span>
              <span className="meter ai"><i style={{ width: "42%" }} /></span>
              <span className="who">Human experts</span>
              <span className="meter"><i style={{ width: "98%" }} /></span>
              <span className="src">Predicting the folded shape of a flat pattern: about 42% against 98%. ORIGAMISPACE benchmark, NeurIPS 2025.</span>
            </div>
          </div>
          <div>
            <p>
              fold-engine does the geometry. It builds the pattern from a measured template, folds it
              rigidly in 3D and checks that closing edges meet, glue flaps sit flat, lids fit the
              opening and stay shut, and nothing goes through anything.
            </p>
            <p className="muted">When something is wrong, it says which panel and how many millimetres to change.</p>
            <CheckReport />
          </div>
        </div>
      </section>

      <section className="sheet" aria-labelledby="boxes" style={{ paddingTop: 0 }}>
        <div className="inner">
          <h2 id="boxes">Seven boxes, any size.</h2>
          <p className="section-lede">
            Sizes are inside sizes in millimetres. Board thickness is compensated, so the box you cut
            is the box you measured for.
          </p>
          <Gallery />
        </div>
      </section>

      <section className="sheet" aria-labelledby="how" style={{ paddingTop: 0 }}>
        <div className="inner">
          <h2 id="how">From a size to a cut file.</h2>
          <ol className="steps">
            <li>
              <h3>Choose a box and its size</h3>
              <p>Pick one of the seven families and type the inside size, or ask your AI in a sentence.</p>
            </li>
            <li>
              <h3>Watch it fold and pass the checks</h3>
              <p>The engine folds the pattern step by step and checks it before any file is written.</p>
            </li>
            <li>
              <h3>Download the files for your machine</h3>
              <p>Print and cut by hand, or send the lines straight to a cutter.</p>

            </li>
          </ol>
          <Outputs />
        </div>
      </section>

      <section className="mat connect" id="connect" aria-labelledby="connect-title">
        <div className="inner">
          <h2 id="connect-title">Give your AI a packaging engineer.</h2>
          <p className="section-lede">
            fold-engine is an MCP server, hosted or on your own machine. Claude, Codex or any MCP client
            can list the boxes, make one, check a pattern it wrote itself and export the files.
          </p>
          <ConnectTabs />
          <p className="contribute">
            The code, the issues and the contributing guide are on{" "}
            <a href={REPO}><GitHubMark />GitHub</a>. New box families and fixes are welcome.
          </p>
        </div>
      </section>

      <footer className="foot">
        <Brand />
        <span>Open source under the MIT licence.</span>
        <span className="right">
          <a href="/workshop">Workshop</a>
          <a href="https://fold-engine-mcp.vercel.app/privacy">Privacy</a>
          <a className="gh" href={REPO}><GitHubMark />GitHub</a>
        </span>
      </footer>
    </main>
  );
}

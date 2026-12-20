import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, Braces, Check, Code2, Copy, Github, Layers3, Monitor, Terminal, Zap, Menu, X } from "lucide-react";

const repo = "https://github.com/rediv-rs/rediv-rs";
const command = "git clone https://github.com/rediv-rs/rediv-rs.git";
export default function RedivPage() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  async function copyCommand() {
    try { await navigator.clipboard.writeText(command); setCopied(true); setCopyError(false); }
    catch { setCopyError(true); }
  }
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="Rediv — home"><span className="brand-icon"><Braces size={24}/></span>rediv<span className="brand-dot">.</span></a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#features" onClick={() => setMenuOpen(false)}>Why Rediv</a>
          <a href="#code" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href={`${repo}/blob/main/README.md`} target="_blank" rel="noreferrer">Documentation <ArrowUpRight size={13}/></a>
        </nav>
        <a className="header-github" href={repo} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a>
        <button className="mobile-menu" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>
      <main>
        <section className="intro-section">
          <div className="intro-copy">
            <a className="release-pill" href="#status"><span className="status-dot"/> Open source project. New possibilities. <ArrowRight size={13}/></a>
            <h1>Rust you<br/>can <span className="highlight-word">see<svg viewBox="0 0 300 15" aria-hidden="true"><path d="M3 9 Q140 -1 295 7 M16 14 Q160 5 280 12"/></svg></span><span className="brand-dot">.</span></h1>
            <p className="intro-description">Build web and desktop interfaces in Rust.<br className="desktop-break"/> With clear .rsx templates, its own runtime<br className="desktop-break"/> and no JavaScript framework in between.</p>
            <div className="intro-actions"><a className="button-primary" href="#get-started">Get started with Rediv <ArrowRight size={17}/></a><a className="button-link" href={`${repo}/blob/main/README.md`} target="_blank" rel="noreferrer">Read the documentation <ArrowUpRight size={16}/></a></div>
            <div className="intro-footnote"><span><Check size={14}/> Open source</span><span><Check size={14}/> MIT / Apache 2.0</span><span><Check size={14}/> Rust 1.85+</span></div>
          </div>
          <div className="code-preview" id="code">
            <div className="editor-top"><div className="window-dots"><i/><i/><i/></div><span>src/main.rsx</span><span className="file-tag">RUST + RSX</span></div>
            <div className="editor-code" aria-label="Example Rediv component"><div className="code-line"><span>1</span><code><b>use</b> rediv::prelude::*;</code></div><div className="code-line"><span>2</span><code> </code></div><div className="code-line"><span>3</span><code className="code-comment">#[component]</code></div><div className="code-line"><span>4</span><code><b>pub fn</b> <em>render_counter</em>() -&gt; Element {'{'}</code></div><div className="code-line"><span>5</span><code>    <b>let</b> count = <em>use_state</em>(|| <strong>0_u32</strong>);</code></div><div className="code-line"><span>6</span><code>    <b>let</b> increment = count.clone();</code></div><div className="code-line"><span>7</span><code> </code></div><div className="code-line"><span>8</span><code>    <i>&lt;main</i> class=<q>counter</q><i>&gt;</i></code></div><div className="code-line"><span>9</span><code>        <i>&lt;h1&gt;</i>Counter<i>&lt;/h1&gt;</i></code></div><div className="code-line"><span>10</span><code>        <i>&lt;output&gt;</i>{'{'}count.get(){'}'}<i>&lt;/output&gt;</i></code></div><div className="code-line"><span>11</span><code>        <i>&lt;button</i> onclick={'{'}<b>move</b> |_|</code></div><div className="code-line"><span>12</span><code>            increment.update(|v| *v += <strong>1</strong>)</code></div><div className="code-line"><span>13</span><code>        {'}'}<i>&gt;</i></code></div><div className="code-line"><span>14</span><code>            Add one</code></div><div className="code-line"><span>15</span><code>        <i>&lt;/button&gt;</i></code></div><div className="code-line"><span>16</span><code>    <i>&lt;/main&gt;</i></code></div><div className="code-line"><span>17</span><code>{'}'}</code></div></div>
            <div className="editor-bottom"><span><span className="status-dot"/> One language. The whole component.</span><span>.rsx</span></div>
            <div className="code-sticker"><Braces size={21}/><span>Familiar syntax.<br/><strong>The power of Rust.</strong></span></div>
          </div>
        </section>
        <section className="platform-strip" aria-label="Technologies"><span>FROM TEMPLATE TO SCREEN</span><div><Code2/> Rust</div><span className="strip-plus">+</span><div><Braces/> .rsx</div><span className="strip-arrow">→</span><div><Zap/> WebAssembly</div><span className="strip-arrow">→</span><div><Monitor/> Web & desktop</div></section>
        <section id="features" className="features-section">
          <div className="section-heading"><div><p className="eyebrow">FEWER LAYERS. MORE FOCUS.</p><h2>Your interface.<br/>In your language.</h2></div><p>Template, state and events in one place.<br/>Rediv keeps together what belongs together.</p></div>
          <div className="feature-grid"><article><span className="feature-icon"><Braces/></span><h3>Readable like your UI</h3><p>JSX-like .rsx templates describe the interface the way it looks. Markup, state and event handling in a single Rust function.</p><span className="feature-label">MARKUP + LOGIC</span></article><article><span className="feature-icon"><Layers3/></span><h3>Rust from start to finish</h3><p>Types, ownership and the borrow checker in your UI too. Components run in the browser as WebAssembly.</p><span className="feature-label">NO JS FRAMEWORK</span></article><article><span className="feature-icon"><Monitor/></span><h3>Web. Desktop. Same code.</h3><p>One approach to interfaces for the browser and for a Tauri desktop window. .rsx tooling and VS Code support are part of the project.</p><span className="feature-label">ONE CODEBASE, TWO WORLDS</span></article></div>
        </section>
        <section className="getting-started" id="get-started"><div><p className="eyebrow">THE FIRST STEP IS SMALL</p><h2>From idea<br/>to first component.</h2><p>You need Rust 1.85 or newer.<br/>Clone the project and explore the counter example.</p><a className="button-link" href={`${repo}/tree/main/examples/counter`} target="_blank" rel="noreferrer">Open the example project <ArrowUpRight size={16}/></a></div><div className="terminal-card"><div className="terminal-title"><Terminal size={16}/> Your terminal <span>QUICK START</span></div><div className="terminal-content"><p># 01 — Clone the project</p><div className="command-row"><code>git clone https://github.com/rediv-rs/rediv-rs.git</code><button onClick={copyCommand} aria-label="Copy command" disabled={!ready}>{copied ? <Check size={16}/> : <Copy size={16}/>}</button></div><p># 02 — Open the folder</p><code>cd rediv-rs</code><p># 03 — Check the web runtime</p><code>cargo check --target wasm32-unknown-unknown</code></div><div className="terminal-note" role="status">{copyError ? "Copying is not available. Select the command and copy it manually." : copied ? "Command copied." : "First add the target: rustup target add wasm32-unknown-unknown"}</div></div></section>
        <section id="status" className="status-section"><div className="status-symbol"><Terminal size={26}/></div><div><p className="eyebrow">HONEST ABOUT WHERE WE ARE</p><h3>Early stage. Plenty of room for ideas.</h3><p>Rediv is an experimental project. The compiler and parts of the runtime are still being developed and the API may change. For learning and prototypes — not for production use yet.</p></div><a href={`${repo}/blob/main/README.md#project-status`} target="_blank" rel="noreferrer">Project status <ArrowUpRight size={16}/></a></section>
        <section className="closing-section"><p className="eyebrow">CREATING STARTS WITH CURIOSITY</p><h2>We can write<br/>the next chapter together<span className="brand-dot">.</span></h2><p>Explore the code, try an idea, or contribute to the project.</p><a className="button-primary" href={repo} target="_blank" rel="noreferrer"><Github size={18}/> Discover Rediv on GitHub <ArrowUpRight size={17}/></a></section>
      </main>
      <footer className="site-footer"><a className="wordmark" href="#">rediv<span className="brand-dot">.</span></a><span>In Rust. Open source.</span><div><a href={`${repo}/blob/main/LICENSE-MIT`} target="_blank" rel="noreferrer">MIT / Apache 2.0</a><a href={repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a></div></footer>
      <span className="sr-only">Documentation showcase; this website does not run the Rust SDK.</span>
    </div>
  );
}

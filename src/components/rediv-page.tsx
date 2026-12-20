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
        <a className="wordmark" href="#" aria-label="Rediv — úvod"><span className="brand-icon"><Braces size={24}/></span>rediv<span className="brand-dot">.</span></a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Hlavní navigace">
          <a href="#moznosti" onClick={() => setMenuOpen(false)}>Proč Rediv</a>
          <a href="#kod" onClick={() => setMenuOpen(false)}>Jak to funguje</a>
          <a href={`${repo}/blob/main/README.md`} target="_blank" rel="noreferrer">Dokumentace <ArrowUpRight size={13}/></a>
        </nav>
        <a className="header-github" href={repo} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a>
        <button className="mobile-menu" aria-label={menuOpen ? "Zavřít navigaci" : "Otevřít navigaci"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>
      <main>
        <section className="intro-section">
          <div className="intro-copy">
            <a className="release-pill" href="#stav"><span className="status-dot"/> Otevřený projekt. Nové možnosti. <ArrowRight size={13}/></a>
            <h1>Rust, který<br/>můžete <span className="highlight-word">vidět<svg viewBox="0 0 300 15" aria-hidden="true"><path d="M3 9 Q140 -1 295 7 M16 14 Q160 5 280 12"/></svg></span><span className="brand-dot">.</span></h1>
            <p className="intro-description">Tvořte webová a desktopová rozhraní v Rustu.<br className="desktop-break"/> S přehlednými .rsx šablonami, vlastním runtime<br className="desktop-break"/> a bez JavaScriptového frameworku.</p>
            <div className="intro-actions"><a className="button-primary" href="#zacit">Začít s Rediv <ArrowRight size={17}/></a><a className="button-link" href={`${repo}/blob/main/README.md`} target="_blank" rel="noreferrer">Prohlédnout dokumentaci <ArrowUpRight size={16}/></a></div>
            <div className="intro-footnote"><span><Check size={14}/> Open source</span><span><Check size={14}/> MIT / Apache 2.0</span><span><Check size={14}/> Rust 1.85+</span></div>
          </div>
          <div className="code-preview" id="kod">
            <div className="editor-top"><div className="window-dots"><i/><i/><i/></div><span>src/main.rsx</span><span className="file-tag">RUST + RSX</span></div>
            <div className="editor-code" aria-label="Ukázka komponenty Rediv"><div className="code-line"><span>1</span><code><b>use</b> rediv::prelude::*;</code></div><div className="code-line"><span>2</span><code> </code></div><div className="code-line"><span>3</span><code className="code-comment">#[component]</code></div><div className="code-line"><span>4</span><code><b>pub fn</b> <em>render_counter</em>() -&gt; Element {'{'}</code></div><div className="code-line"><span>5</span><code>    <b>let</b> count = <em>use_state</em>(|| <strong>0_u32</strong>);</code></div><div className="code-line"><span>6</span><code>    <b>let</b> increment = count.clone();</code></div><div className="code-line"><span>7</span><code> </code></div><div className="code-line"><span>8</span><code>    <i>&lt;main</i> class=<q>counter</q><i>&gt;</i></code></div><div className="code-line"><span>9</span><code>        <i>&lt;h1&gt;</i>Counter<i>&lt;/h1&gt;</i></code></div><div className="code-line"><span>10</span><code>        <i>&lt;output&gt;</i>{'{'}count.get(){'}'}<i>&lt;/output&gt;</i></code></div><div className="code-line"><span>11</span><code>        <i>&lt;button</i> onclick={'{'}<b>move</b> |_|</code></div><div className="code-line"><span>12</span><code>            increment.update(|v| *v += <strong>1</strong>)</code></div><div className="code-line"><span>13</span><code>        {'}'}<i>&gt;</i></code></div><div className="code-line"><span>14</span><code>            Add one</code></div><div className="code-line"><span>15</span><code>        <i>&lt;/button&gt;</i></code></div><div className="code-line"><span>16</span><code>    <i>&lt;/main&gt;</i></code></div><div className="code-line"><span>17</span><code>{'}'}</code></div></div>
            <div className="editor-bottom"><span><span className="status-dot"/> Jeden jazyk. Celá komponenta.</span><span>.rsx</span></div>
            <div className="code-sticker"><Braces size={21}/><span>Známý zápis.<br/><strong>Síla Rustu.</strong></span></div>
          </div>
        </section>
        <section className="platform-strip" aria-label="Technologie"><span>OD ŠABLONY AŽ PO OBRAZOVKU</span><div><Code2/> Rust</div><span className="strip-plus">+</span><div><Braces/> .rsx</div><span className="strip-arrow">→</span><div><Zap/> WebAssembly</div><span className="strip-arrow">→</span><div><Monitor/> Web & desktop</div></section>
        <section id="moznosti" className="features-section">
          <div className="section-heading"><div><p className="eyebrow">MÉNĚ VRSTEV. VÍCE SOUSTŘEDĚNÍ.</p><h2>Vaše rozhraní.<br/>Vaším jazykem.</h2></div><p>Šablona, stav a události na jednom místě.<br/>Rediv spojuje to, co k sobě patří.</p></div>
          <div className="feature-grid"><article><span className="feature-icon"><Braces/></span><h3>Čitelné jako vaše UI</h3><p>JSX-like .rsx šablony popisují rozhraní tak, jak vypadá. Značky, stav i obsluha událostí v jedné Rust funkci.</p><span className="feature-label">MARKUP + LOGIKA</span></article><article><span className="feature-icon"><Layers3/></span><h3>Rust od začátku do konce</h3><p>Typy, vlastnictví a borrow checker i ve vašem UI. Komponenty běží v prohlížeči jako WebAssembly.</p><span className="feature-label">BEZ JS FRAMEWORKU</span></article><article><span className="feature-icon"><Monitor/></span><h3>Web. Desktop. Stejný kód.</h3><p>Jeden přístup k rozhraní pro prohlížeč i desktopové okno v Tauri. Nástroje pro .rsx a VS Code součástí projektu.</p><span className="feature-label">JEDEN KÓD, DVA SVĚTY</span></article></div>
        </section>
        <section className="getting-started" id="zacit"><div><p className="eyebrow">PRVNÍ KROK JE MALÝ</p><h2>Od nápadu<br/>k první komponentě.</h2><p>Potřebujete Rust 1.85 nebo novější.<br/>Stáhněte projekt a prozkoumejte ukázku počítadla.</p><a className="button-link" href={`${repo}/tree/main/examples/counter`} target="_blank" rel="noreferrer">Otevřít ukázkový projekt <ArrowUpRight size={16}/></a></div><div className="terminal-card"><div className="terminal-title"><Terminal size={16}/> Váš terminál <span>QUICK START</span></div><div className="terminal-content"><p># 01 — Stáhněte projekt</p><div className="command-row"><code>git clone https://github.com/rediv-rs/rediv-rs.git</code><button onClick={copyCommand} aria-label="Zkopírovat příkaz" disabled={!ready}>{copied ? <Check size={16}/> : <Copy size={16}/>}</button></div><p># 02 — Otevřete složku</p><code>cd rediv-rs</code><p># 03 — Zkontrolujte webový runtime</p><code>cargo check --target wasm32-unknown-unknown</code></div><div className="terminal-note" role="status">{copyError ? "Kopírování není dostupné. Označte příkaz a zkopírujte ho ručně." : copied ? "Příkaz zkopírován." : "Nejprve přidejte target: rustup target add wasm32-unknown-unknown"}</div></div></section>
        <section id="stav" className="status-section"><div className="status-symbol"><Terminal size={26}/></div><div><p className="eyebrow">OTEVŘENĚ O TOM, KDE JSME</p><h3>Raná fáze. Velký prostor pro nápady.</h3><p>Rediv je experimentální projekt. Kompilátor a některé části runtime se stále vyvíjejí a API se může měnit. Pro učení a prototypy — zatím ne pro produkční nasazení.</p></div><a href={`${repo}/blob/main/README.md#project-status`} target="_blank" rel="noreferrer">Stav projektu <ArrowUpRight size={16}/></a></section>
        <section className="closing-section"><p className="eyebrow">TVORBA ZAČÍNÁ ZVĚDAVOSTÍ</p><h2>Další kapitolu můžeme<br/>napsat společně<span className="brand-dot">.</span></h2><p>Prozkoumejte kód, vyzkoušejte nápad nebo přispějte k projektu.</p><a className="button-primary" href={repo} target="_blank" rel="noreferrer"><Github size={18}/> Objevte Rediv na GitHubu <ArrowUpRight size={17}/></a></section>
      </main>
      <footer className="site-footer"><a className="wordmark" href="#">rediv<span className="brand-dot">.</span></a><span>V Rustu. S otevřeným zdrojem.</span><div><a href={`${repo}/blob/main/LICENSE-MIT`} target="_blank" rel="noreferrer">MIT / Apache 2.0</a><a href={repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a></div></footer>
      <span className="sr-only">Dokumentační ukázka; tento web nespouští Rust SDK.</span>
    </div>
  );
}

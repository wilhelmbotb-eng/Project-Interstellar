import { useState } from "react";
import { Bell, ChevronDown, CircleHelp, Home, Library, Menu, Play, ShieldCheck, Users, X } from "lucide-react";

type Page = "Overview" | "Library" | "News" | "Community";
const seasons = [
  { id: "s1", name: "Season 1", range: "October — December 2017", tag: "THE BEGINNING", tone: "one", status: "Archive entry" },
  { id: "s2", name: "Season 2", range: "December 2017 — February 2018", tag: "KNIGHTS & KINGDOMS", tone: "two", status: "Archive entry" },
  { id: "s3", name: "Season 3", range: "February — April 2018", tag: "METEORS", tone: "three", status: "Archive entry" },
  { id: "s4", name: "Season 4", range: "May — July 2018", tag: "VISITORS", tone: "four", status: "Archive entry" },
  { id: "s5", name: "Season 5", range: "July — September 2018", tag: "WORLDS COLLIDE", tone: "five", status: "Archive entry" },
  { id: "s6", name: "Season 6", range: "September — December 2018", tag: "DARKNESS RISES", tone: "six", status: "Archive entry" },
  { id: "s7", name: "Season 7", range: "December 2018 — February 2019", tag: "YOU BETTER WATCH OUT", tone: "seven", status: "Archive entry" },
  { id: "s8", name: "Season 8", range: "February — May 2019", tag: "X MARKS THE SPOT", tone: "eight", status: "Archive entry" },
  { id: "s9", name: "Season 9", range: "May — August 2019", tag: "THE FUTURE IS HERE", tone: "nine", status: "Archive entry" },
  { id: "sx", name: "Season X", range: "August — October 2019", tag: "OUT OF TIME", tone: "ten", status: "Archive entry" }
];
const nav: { label: Page; icon: typeof Home }[] = [{ label: "Overview", icon: Home }, { label: "Library", icon: Library }, { label: "News", icon: Bell }, { label: "Community", icon: Users }];

function App() {
  const [page, setPage] = useState<Page>("Overview");
  const [selected, setSelected] = useState("sx");
  const [notice, setNotice] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const current = seasons.find(s => s.id === selected)!;

  return <div className="app-shell">
    <aside className={mobileNav ? "sidebar open" : "sidebar"}>
      <div className="brand"><div className="brand-mark"><span>✳</span></div><div><strong>INTERSTELLAR</strong><small>CHAPTER ONE PROJECT</small></div><button className="mobile-close" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(({label, icon: Icon}) => <button key={label} className={page === label ? "nav-item active" : "nav-item"} onClick={() => {setPage(label); setMobileNav(false);}}><Icon size={17}/><span>{label}</span>{label === "News" && <i className="nav-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="status-card"><div className="status-line"><span className="status-dot"/> PROJECT STATUS</div><strong>In development</strong><p>Building the foundation for an authorised legacy experience.</p></div>
        <button className="nav-item muted" onClick={() => setNotice(true)}><CircleHelp size={17}/> <span>Project information</span></button>
        <div className="profile"><div className="avatar">IS</div><div><strong>INTERSTELLAR</strong><small>Community build</small></div><ChevronDown size={15}/></div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileNav(true)}><Menu size={20}/></button><div className="breadcrumb">PROJECT <span>/</span> <b>{page.toUpperCase()}</b></div><div className="top-actions"><span className="build-label"><i/> EARLY DEVELOPMENT</span><button className="icon-button" aria-label="Project information" onClick={() => setNotice(true)}><CircleHelp size={18}/></button></div></header>

      {page === "Overview" && <div className="content">
        <section className="hero">
          <div className="hero-copy"><div className="eyebrow"><span/> A CHAPTER ONE PRESERVATION PROJECT</div><h1>THE ISLAND<br/><em>NEVER FORGOTTEN.</em></h1><p>Revisiting the moments, seasons and memories that made Chapter One special. Built carefully, transparently, and around authorised experiences.</p><div className="hero-actions"><button className="primary-button" onClick={() => setPage("Library")}><Library size={16}/> EXPLORE THE ARCHIVE</button><button className="secondary-button" onClick={() => setNotice(true)}><CircleHelp size={16}/> HOW IT WORKS</button></div></div>
          <div className="hero-art"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="planet"><div className="planet-shade"/><div className="planet-ring"/></div><div className="star star-a">✦</div><div className="star star-b">✧</div><div className="star star-c">·</div><div className="art-caption"><span>001 / 010</span><b>THE ORIGINAL ERA</b></div></div>
          <div className="hero-index">01 <span>—</span> 06</div>
        </section>
        <section className="section-head"><div><div className="eyebrow">THE ARCHIVE</div><h2>Explore the seasons</h2><p>A timeline of the original Chapter One era.</p></div><button className="text-link" onClick={() => setPage("Library")}>VIEW FULL LIBRARY <span>↗</span></button></section>
        <div className="season-grid">{seasons.slice(7,10).map((s,i) => <button key={s.id} className="season-card" onClick={() => {setSelected(s.id);setPage("Library");}}><div className={"season-art art-"+s.tone}><span className="season-number">0{i+1}</span><div className="art-symbol">{["✧","✦","◈"][i]}</div><span className="art-label">{s.tag}</span></div><div className="season-info"><div><strong>{s.name}</strong><small>{s.range}</small></div><span className="arrow">↗</span></div></button>)}</div>
        <section className="notice-strip"><div className="notice-icon"><ShieldCheck size={20}/></div><div><strong>Built with preservation in mind.</strong><p>INTERSTELLAR does not distribute Fortnite game files or bypass Epic services. Play functionality will only be enabled for experiences we are authorised to provide.</p></div><span className="notice-tag">TRANSPARENT BY DESIGN</span></section>
      </div>}

      {page === "Library" && <div className="content subpage"><div className="eyebrow">THE CHAPTER ONE ARCHIVE</div><h1 className="page-title">Season library<span>.</span></h1><p className="page-intro">Explore the timeline. Select a season to view its archive entry.</p><div className="library-layout"><div className="season-list">{seasons.map((s,i)=><button key={s.id} className={selected===s.id?"season-row selected":"season-row"} onClick={()=>setSelected(s.id)}><span className="row-number">0{i+1}</span><span><b>{s.name}</b><small>{s.range}</small></span><span className="row-arrow">↗</span></button>)}</div><div className="season-detail"><div className={"detail-art art-"+current.tone}><span>{current.tag}</span><b>{current.name.toUpperCase()}</b></div><div className="detail-body"><div className="detail-kicker">ARCHIVE ENTRY / {current.id.toUpperCase()}</div><h2>{current.name}</h2><p>{current.range}</p>{current.id === "sx" && <><p className="season-summary">The final season of Chapter One. Rift Zones transformed familiar locations, the island shifted around the Zero Point, and the season ended with The End event.</p><div className="archive-facts"><div><span>SEASON THEME</span><b>OUT OF TIME</b></div><div><span>KEY FEATURES</span><b>Rift Zones · Missions · B.R.U.T.E.</b></div><div><span>FINAL EVENT</span><b>The End</b></div></div></>}<div className="detail-status"><span className="status-dot"/> {current.status.toUpperCase()}</div><button className="primary-button disabled-button" onClick={()=>setNotice(true)}><Play size={15}/> PLAY UNAVAILABLE</button><small className="detail-note">No authorised legacy game build is connected.</small></div></div></div></div>}

      {page === "News" && <div className="content subpage"><div className="eyebrow">PROJECT UPDATES</div><h1 className="page-title">Development log<span>.</span></h1><p className="page-intro">Updates from the INTERSTELLAR project.</p><div className="news-card"><div className="news-date">03 DEC 2026 <span>·</span> PROJECT FOUNDATION</div><h2>The project begins.</h2><p>The first INTERSTELLAR launcher foundation is now in development. This initial build establishes the interface, season archive and project structure. Legacy gameplay remains unavailable until an authorised route is established.</p><span className="news-status">FOUNDATION / 001</span></div></div>}

      {page === "Community" && <div className="content subpage"><div className="eyebrow">BE PART OF THE PROJECT</div><h1 className="page-title">The community<span>.</span></h1><p className="page-intro">A place for people who still remember the original island.</p><div className="community-panel"><div className="community-icon"><Users size={26}/></div><h2>Community features are coming.</h2><p>News, feedback and community links will be added here as the project develops.</p><button className="secondary-button" onClick={()=>setNotice(true)}>PROJECT DETAILS <span>↗</span></button></div></div>}

      <footer><span>© 2026 INTERSTELLAR PROJECT</span><span>NOT AFFILIATED WITH EPIC GAMES OR FORTNITE</span><span>BUILD 0.1.0 · FOUNDATION</span></footer>
    </main>
    {notice && <div className="modal-backdrop" onClick={()=>setNotice(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setNotice(false)}><X size={18}/></button><div className="modal-icon"><ShieldCheck size={23}/></div><div className="eyebrow">PROJECT TRANSPARENCY</div><h2>Authorised experiences only.</h2><p>INTERSTELLAR is an independent community project. This launcher currently contains an interface and historical season archive only. It does not include Fortnite game files, connect to Epic's services, or provide custom matchmaking.</p><p>Any future gameplay integration will require the appropriate rights and an authorised distribution or access method.</p><button className="primary-button modal-done" onClick={()=>setNotice(false)}>GOT IT</button></div></div>}
  </div>;
}
export default App;
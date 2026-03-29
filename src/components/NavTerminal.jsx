import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { navRoutes } from '../config/navRoutes';
import { campusPulse, hackathons, opportunities, techNews, tickerItems } from '../data/mockData';
import './NavTerminal.css';

const PROMPT = 'guest@techpulse:~$';

function resolveCdTarget(raw) {
  if (raw === undefined || raw === '') return '/';
  let arg = raw.trim();
  if (arg === '~' || arg === '/') return '/';
  arg = arg.replace(/^\/+/, '').replace(/\/+$/, '').toLowerCase();
  if (arg === '' || arg === '~') return '/';

  const asPath = '/' + arg;
  if (navRoutes.some((r) => r.path === asPath)) return asPath;

  for (const r of navRoutes) {
    if (r.aliases.some((a) => a === arg)) return r.path;
  }
  return null;
}

function labelForPath(pathname) {
  const r = navRoutes.find((x) => x.path === pathname);
  return r ? r.label : pathname;
}

function formatLocalTime(d = new Date()) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  } catch {
    return d.toLocaleString();
  }
}

function getUpcomingHackathons() {
  const upcoming = hackathons.filter((h) => h.status === 'UPCOMING');
  const live = hackathons.filter((h) => h.status === 'LIVE');
  const ended = hackathons.filter((h) => h.status === 'ENDED');
  return { live, upcoming, ended };
}

function runLine(line, navigate, location) {
  const trimmed = line.trim();
  if (!trimmed) return { type: 'skip' };

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const rest = trimmed.slice(parts[0].length).trim();

  if (cmd === 'help' || cmd === 'man') {
    return {
      type: 'text',
      lines: [
        'Available commands:',
        '  cd <dir>     — change page (e.g. cd news, cd /hackathons, cd ~)',
        '  ls, routes   — list pages and aliases',
        '  pwd          — show current route',
        '  clear        — clear output below',
        '',
        'OPS MODE:',
        '  status       — system status & counts',
        '  today        — what’s live / upcoming right now',
        '  intel        — top signals (ticker + campus priority)',
        '  open <name>  — quick open (same as cd, e.g. open news)',
        '  help         — this message',
      ],
    };
  }

  if (cmd === 'ls' || cmd === 'routes') {
    const lines = ['Pages (use cd <name> or cd /path>):'];
    navRoutes.forEach((r) => {
      lines.push(`  ${r.path}  ${r.label}`);
      if (r.aliases.length) lines.push(`      aliases: ${r.aliases.join(', ')}`);
    });
    return { type: 'text', lines };
  }

  if (cmd === 'pwd') {
    return {
      type: 'text',
      lines: [`${location.pathname}  (${labelForPath(location.pathname)})`],
    };
  }

  if (cmd === 'status') {
    const { live, upcoming } = getUpcomingHackathons();
    return {
      type: 'text',
      ok: true,
      lines: [
        `STATUS @ ${formatLocalTime()}`,
        `route: ${location.pathname} (${labelForPath(location.pathname)})`,
        `signal: tech_news=${techNews.length}  campus_pulse=${campusPulse.length}  opportunities=${opportunities.length}`,
        `hackathons: live=${live.length}  upcoming=${upcoming.length}`,
        'system: ● online',
      ],
    };
  }

  if (cmd === 'today') {
    const { live, upcoming } = getUpcomingHackathons();
    const lines = [`TODAY @ ${formatLocalTime()}`];

    if (live.length) {
      lines.push('');
      lines.push('LIVE:');
      live.slice(0, 3).forEach((h) => lines.push(`  • ${h.name}  (${h.date})`));
    }

    if (upcoming.length) {
      lines.push('');
      lines.push('UPCOMING:');
      upcoming.slice(0, 3).forEach((h) => lines.push(`  • ${h.name}  (${h.date})`));
    }

    if (!live.length && !upcoming.length) {
      lines.push('No live/upcoming hackathons listed.');
    }

    lines.push('');
    lines.push('Tip: use `open hackathons` to view details.');

    return { type: 'text', ok: true, lines };
  }

  if (cmd === 'intel') {
    const hot = campusPulse.filter((x) => x.priority === 'high').slice(0, 3);
    const tick = tickerItems.slice(0, 5);
    const lines = [`INTEL @ ${formatLocalTime()}`, ''];
    lines.push('TICKER:');
    tick.forEach((t) => lines.push(`  → ${t}`));
    lines.push('');
    lines.push('CAMPUS (high priority):');
    if (!hot.length) {
      lines.push('  (none)');
    } else {
      hot.forEach((i) => lines.push(`  ! ${i.type}: ${i.title}`));
    }
    lines.push('');
    lines.push('Tip: toggle Campus Pulse inside Tech News page.');
    return { type: 'text', ok: true, lines };
  }

  if (cmd === 'clear') {
    return { type: 'clear' };
  }

  if (cmd === 'open') {
    const target = resolveCdTarget(rest);
    if (target === null) {
      return {
        type: 'text',
        lines: [`open: no such page: ${rest || '(empty)'}`],
        error: true,
      };
    }
    if (target === location.pathname) {
      return { type: 'text', lines: [`Already at ${target}`] };
    }
    navigate(target);
    return {
      type: 'text',
      lines: [`→ ${target} (${labelForPath(target)})`],
      ok: true,
    };
  }

  if (cmd === 'cd') {
    const target = resolveCdTarget(rest);
    if (target === null) {
      return {
        type: 'text',
        lines: [`cd: no such page: ${rest || '(empty)'}`],
        error: true,
      };
    }
    if (target === location.pathname) {
      return { type: 'text', lines: [`Already at ${target}`] };
    }
    navigate(target);
    return {
      type: 'text',
      lines: [`→ ${target} (${labelForPath(target)})`],
      ok: true,
    };
  }

  return {
    type: 'text',
    lines: [`command not found: ${parts[0]}`, `Type 'help' for available commands.`],
    error: true,
  };
}

export default function NavTerminal() {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState('');
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const outputEndRef = useRef(null);

  const scrollOutputToEnd = useCallback(() => {
    outputEndRef.current?.scrollIntoView({ block: 'end' });
  }, []);

  useEffect(() => {
    if (open) {
      scrollOutputToEnd();
      const t = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(t);
    }
  }, [open, lines, scrollOutputToEnd]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cmdLine = input;
    setInput('');
    const result = runLine(cmdLine, navigate, location);

    setLines((prev) => {
      if (result.type === 'skip') return prev;
      if (result.type === 'clear') return [];
      const next = [...prev, { kind: 'cmd', text: `${PROMPT} ${cmdLine}` }];
      if (result.type === 'text') {
        const kind = result.error ? 'err' : result.ok ? 'ok' : 'out';
        return [...next, ...result.lines.map((text) => ({ kind, text }))];
      }
      return next;
    });
  };

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (panelRef.current?.contains(e.target)) return;
      const toggle = e.target.closest?.('.nav-terminal-toggle');
      if (toggle) return;
      setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="nav-terminal-wrap" ref={panelRef}>
      <button
        type="button"
        className={`nav-terminal-toggle ${open ? 'active' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="nav-terminal-panel"
        title="Terminal navigation (secondary)"
      >
        <span className="nav-terminal-toggle-icon" aria-hidden>
          &gt;_
        </span>
        <span className="nav-terminal-toggle-label">CLI</span>
      </button>

      {open && (
        <div className="nav-terminal-panel" id="nav-terminal-panel" role="region" aria-label="Terminal navigation">
          <div className="nav-terminal-hints" aria-hidden="false">
            <p className="nav-terminal-hint-title">
              // <code>cd</code> + Enter to navigate · <code>ls</code> · <code>help</code> · <code>status</code> · <code>today</code> · <code>intel</code>
            </p>
            <p className="nav-terminal-hint-compact">
              e.g. <code>cd ~</code> <code>cd news</code> <code>cd hacks</code> <code>cd jobs</code>{' '}
              <code>cd clubs</code> <code>cd feed</code>
            </p>
          </div>
          <div className="nav-terminal-output" role="log" aria-live="polite">
            {lines.map((row, i) => (
              <div key={i} className={`nav-terminal-line nav-terminal-line--${row.kind}`}>
                {row.text}
              </div>
            ))}
            <div ref={outputEndRef} />
          </div>
          <form className="nav-terminal-form" onSubmit={handleSubmit}>
            <span className="nav-terminal-prompt" aria-hidden>
              {PROMPT}
            </span>
            <input
              ref={inputRef}
              type="text"
              className="nav-terminal-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type `help` or `status`"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              aria-label="Terminal command"
            />
          </form>
        </div>
      )}
    </div>
  );
}

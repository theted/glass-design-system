import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  GlassAvatar,
  GlassBadge,
  GlassButton,
  GlassCheckbox,
  GlassCluster,
  GlassCommandDialog,
  GlassDrawer,
  GlassField,
  GlassInput,
  GlassKbd,
  GlassMenu,
  GlassMenuItem,
  GlassPanel,
  GlassPopover,
  GlassProgress,
  GlassSegmented,
  GlassSelect,
  GlassStack,
  GlassTable,
  GlassTextarea,
  GlassToast,
} from 'glass-design-system';
import type { GlassCommandItem, GlassTone } from 'glass-design-system';
import { ArrowRightIcon, CheckIcon, CodeIcon, LayersIcon, MenuIcon, NextIcon, PauseIcon, PlayIcon, PlusIcon, SearchIcon, SlidersIcon } from '../demos/icons';
import { ThemeControls } from '../site/ThemeControls';
import { REPO } from '../site/Header';
import { usePageTitle } from '../site/Page';
import { CoolingChart, CoolingTable } from './CoolingChart';
import { LEHRS, MAKERS, NOW, PIECES, STAGES, clock, temperature } from './data';
import type { Lehr, Piece, Stage } from './data';

const TONES: Record<Stage, GlassTone> = { 'On the pipe': 'light', 'In a lehr': 'info', 'Cold work': 'neutral', Ready: 'success', Cracked: 'danger' };
const DOING = ['In the cold shop', 'Minding the lehrs', 'On the pipe'];
const COUNT = ['Nothing is', 'One piece is', 'Two pieces are', 'Three pieces are', 'Four pieces are'];
const SONGS = ['Low sun, cold water', 'Third gather', 'Snow on the furnace roof'];
const FILTERS = ['All', ...STAGES] as const;

const grams = (g: number) => (g < 1000 ? `${g} g` : `${(g / 1000).toFixed(2)} kg`);
const done = (p: Piece) => (p.stage === 'Ready' ? 'Done' : p.stage === 'Cracked' ? 'Never' : p.done === null ? 'Not yet known' : `${clock(p.done)}${p.done >= 1440 ? ', tomorrow' : ''}`);
const next = (stage: Stage): Stage | undefined => STAGES[STAGES.indexOf(stage as (typeof STAGES)[number]) + 1];
const moveTo: Partial<Record<Stage, string>> = { 'In a lehr': 'Put it in a lehr', 'Cold work': 'Move to cold work', Ready: 'Mark as ready' };

const status = (lehr: Lehr): { tone: GlassTone; text: string } =>
  Math.abs(lehr.off) <= 8
    ? { tone: 'success', text: 'On the curve' }
    : { tone: 'warning', text: `${Math.abs(lehr.off)}° ${lehr.off < 0 ? 'behind' : 'above'}` };

const Side = ({ lehr, onLehr }: { lehr: Lehr; onLehr: (lehr: Lehr) => void }) => (
  <>
    <GlassStack gap={2}>
      <p className="glass-caption studio__label">Lehrs</p>
      <GlassMenu role="group" aria-label="Lehrs">
        {LEHRS.map((l) => (
          <GlassMenuItem key={l.id} role={undefined} aria-current={l.id === lehr.id || undefined} hint={`${temperature(l)}°`} onClick={() => onLehr(l)}>
            {l.name}
          </GlassMenuItem>
        ))}
      </GlassMenu>
    </GlassStack>
    <GlassStack gap={2}>
      <p className="glass-caption studio__label">In today</p>
      <ul className="studio__crew">
        {MAKERS.map((name, i) => (
          <li key={name}>
            <GlassAvatar name={name} aria-hidden="true" />
            <span>
              {name}
              <span className="glass-caption">{DOING[i]}</span>
            </span>
          </li>
        ))}
      </ul>
    </GlassStack>
    <div className="studio__foot">
      <GlassPopover
        placement="top-start"
        padded
        aria-label="Theme"
        className="site-theme"
        trigger={
          <GlassButton size="sm" variant="ghost">
            <SlidersIcon /> Tune the glass
          </GlassButton>
        }
      >
        <ThemeControls />
      </GlassPopover>
      <GlassButton as="a" href={`${REPO}/tree/master/src/showcase/studio`} size="sm" variant="ghost">
        <CodeIcon /> Read the source
      </GlassButton>
      <GlassButton as={Link} to="/examples" size="sm" variant="ghost">
        <ArrowRightIcon style={{ rotate: '180deg' }} /> Back to the docs
      </GlassButton>
    </div>
  </>
);

const Radio = ({ playing, onPlaying }: { playing: boolean; onPlaying: (playing: boolean) => void }) => {
  const [song, setSong] = useState(0);
  return (
    <GlassPanel as="section" aria-label="Workshop radio" radius="card" padding="sm" className="studio__radio">
      <span className="studio__disc" data-playing={playing} aria-hidden="true" />
      <span className="studio__song">
        <span className="glass-label" style={{ color: 'var(--color-text)' }}>{SONGS[song]}</span>
        <span className="glass-caption">Kosta Ensemble</span>
      </span>
      <GlassCluster gap={1} style={{ flexWrap: 'nowrap' }}>
        <GlassButton icon size="sm" aria-label={playing ? 'Pause' : 'Play'} onClick={() => onPlaying(!playing)}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </GlassButton>
        <GlassButton icon size="sm" variant="ghost" aria-label="Next song" onClick={() => setSong((s) => (s + 1) % SONGS.length)}>
          <NextIcon />
        </GlassButton>
      </GlassCluster>
    </GlassPanel>
  );
};

/**
 * A whole app built from the system: a day in a glassworks. The page is
 * layout; everything you can see or press is a component.
 */
const Studio = () => {
  const navigate = useNavigate();
  const [lehr, setLehr] = useState(LEHRS[0]!);
  const [view, setView] = useState<'Curve' | 'Numbers'>('Curve');
  const [pieces, setPieces] = useState(PIECES);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [openId, setOpenId] = useState<string | null>(null);
  const [panel, setPanel] = useState<'menu' | 'search' | 'new' | null>(null);
  const [playing, setPlaying] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  usePageTitle('Studio');

  const piece = pieces.find((p) => p.id === openId);
  const close = () => setPanel(null);
  const showLehr = (l: Lehr) => {
    setLehr(l);
    close();
  };

  const advance = (p: Piece) => {
    const stage = next(p.stage);
    if (!stage) return;
    setPieces((all) => all.map((other) => (other.id === p.id ? { ...other, stage } : other)));
    setOpenId(null);
    setToast(`${p.name}: ${stage.toLowerCase()}.`);
  };

  const add = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get('name')).trim();
    setPieces((all) => [
      { id: `n${all.length}`, name, maker: String(form.get('maker')), stage: 'On the pipe', weight: Number(form.get('weight')), done: null, note: String(form.get('note')) },
      ...all,
    ]);
    setFilter('All');
    close();
    setToast(`${name} is on the pipe.`);
  };

  const commands: GlassCommandItem[] = [
    { id: 'new', group: 'Do', label: 'New piece', icon: <PlusIcon />, keywords: 'add create', onSelect: () => setPanel('new') },
    { id: 'radio', group: 'Do', label: playing ? 'Pause the radio' : 'Play the radio', icon: playing ? <PauseIcon /> : <PlayIcon />, keywords: 'music song', onSelect: () => setPlaying(!playing) },
    { id: 'docs', group: 'Do', label: 'Back to the docs', icon: <ArrowRightIcon />, keywords: 'exit leave', onSelect: () => void navigate('/examples') },
    ...LEHRS.map((l) => ({ id: l.id, group: 'Lehrs', label: l.name, icon: <LayersIcon />, hint: `${temperature(l)}°`, keywords: l.load, onSelect: () => setLehr(l) })),
    ...pieces.map((p) => ({ id: p.id, group: 'Pieces', label: p.name, hint: p.stage, keywords: p.maker, onSelect: () => setOpenId(p.id) })),
  ];

  const shown = filter === 'All' ? pieces : pieces.filter((p) => p.stage === filter);
  const state = status(lehr);
  const waiting = pieces.filter((p) => p.stage === 'Cold work').length;

  return (
    <div className="studio">
      <GlassPanel as="aside" aria-label="Glassworks" intensity="subtle" radius="sheet" padding="sm" pointerLight={false} className="studio__side">
        <p className="studio__brand">Low Sun Glass</p>
        <Side lehr={lehr} onLehr={showLehr} />
      </GlassPanel>

      <main className="studio__main" id="main">
        <header className="studio__head">
          <GlassButton icon variant="ghost" aria-label="Menu" className="studio__menu" onClick={() => setPanel('menu')}>
            <MenuIcon />
          </GlassButton>
          <div className="studio__title">
            <h1 className="glass-h2">Tuesday in the hot shop</h1>
            <p className="glass-small">
              It’s {clock(NOW)}. {COUNT[waiting] ?? `${waiting} pieces are`} waiting in the cold shop.
            </p>
          </div>
          <GlassCluster gap={2} className="studio__actions">
            <GlassButton onClick={() => setPanel('search')} aria-keyshortcuts="Control+K Meta+K">
              <SearchIcon /> Search <GlassKbd className="studio__wide">Ctrl K</GlassKbd>
            </GlassButton>
            <GlassButton variant="primary" onClick={() => setPanel('new')}>
              <PlusIcon /> New piece
            </GlassButton>
          </GlassCluster>
        </header>

        <GlassPanel as="section" aria-labelledby="lehr" radius="panel" glow className="studio__lehr">
          <GlassStack gap={6}>
            <GlassCluster justify="between" style={{ alignItems: 'flex-start' }}>
              <GlassStack gap={2}>
                <GlassCluster gap={3}>
                  <h2 id="lehr" className="glass-h4">{lehr.name}</h2>
                  <GlassBadge tone={state.tone} dot>{state.text}</GlassBadge>
                </GlassCluster>
                <p className="studio__degrees">{temperature(lehr)}°</p>
                <p className="glass-small">{lehr.load}. Open it at {clock(lehr.plan[lehr.plan.length - 1]![0])}.</p>
              </GlassStack>
              <GlassSegmented size="sm" aria-label="Show the day as" options={['Curve', 'Numbers'] as const} value={view} onChange={setView} />
            </GlassCluster>
            {view === 'Curve' ? <CoolingChart lehr={lehr} /> : <CoolingTable lehr={lehr} />}
          </GlassStack>
        </GlassPanel>

        <div className="studio__beside">
          <GlassPanel as="section" aria-labelledby="furnace" radius="card" padding="sm">
            <GlassStack gap={4}>
              <GlassCluster justify="between">
                <h2 id="furnace" className="glass-h4">Furnace</h2>
                <span className="studio__reading">1118°</span>
              </GlassCluster>
              <GlassProgress label="Glass left" value={62} max={120} format={(v, max) => `${v} of ${max} kg`} />
            </GlassStack>
          </GlassPanel>
          <GlassPanel as="section" aria-labelledby="todo" radius="card" padding="sm" className="studio__todo">
            <GlassStack gap={4}>
              <h2 id="todo" className="glass-h4">Before you go</h2>
              <GlassStack gap={3}>
                <GlassCheckbox label="Skim the furnace" defaultChecked />
                <GlassCheckbox label="Charge 40 kg of cullet" description="After the last gather, so it melts overnight." />
                <GlassCheckbox label="Prop the door of lehr 1" description={`Not before ${clock(LEHRS[0]!.plan[3]![0])}.`} />
                <GlassCheckbox label="Sweep round the benches" description="Mind the smoke bowl." />
              </GlassStack>
            </GlassStack>
          </GlassPanel>
          <Radio playing={playing} onPlaying={setPlaying} />
        </div>

        <GlassPanel as="section" aria-labelledby="pieces" radius="panel" padding="none" className="studio__pieces">
          <div className="studio__pieces-head">
            <h2 id="pieces" className="glass-h4">Pieces</h2>
            <div className="studio__filter">
              <GlassSegmented size="sm" aria-label="Show" options={FILTERS} value={filter} onChange={setFilter} />
            </div>
          </div>
          <GlassTable
            caption="Pieces"
            hideCaption
            rowKey="id"
            rows={shown}
            narrow="stack"
            empty={`Nothing here now. Last checked at ${clock(NOW)}.`}
            columns={[
              {
                key: 'name',
                header: 'Piece',
                sortable: true,
                cell: (p) => (
                  <button type="button" className="glass-link studio__open" onClick={() => setOpenId(p.id)}>
                    {p.name}
                  </button>
                ),
              },
              { key: 'stage', header: 'Where', sortable: true, value: (p) => [...STAGES, 'Cracked'].indexOf(p.stage), cell: (p) => <GlassBadge tone={TONES[p.stage]} dot>{p.stage}</GlassBadge> },
              { key: 'maker', header: 'Maker', sortable: true },
              { key: 'weight', header: 'Weight', align: 'end', sortable: 'desc', cell: (p) => grams(p.weight) },
              { key: 'done', header: 'Done', align: 'end', sortable: true, cell: done },
            ]}
          />
        </GlassPanel>
        <p className="glass-caption studio__note">A made-up glassworks: the people, the pieces and the temperatures.</p>
      </main>

      <GlassDrawer side="left" size="sm" open={panel === 'menu'} onClose={close} title="Low Sun Glass">
        <div className="studio__drawer">
          <Side lehr={lehr} onLehr={showLehr} />
        </div>
      </GlassDrawer>

      <GlassDrawer
        open={!!piece}
        onClose={() => setOpenId(null)}
        title={piece?.name}
        description={piece && `Made by ${piece.maker}`}
        footer={
          <>
            <GlassButton variant="ghost" onClick={() => setOpenId(null)}>Close</GlassButton>
            {piece && next(piece.stage) && piece.stage !== 'Cracked' && (
              <GlassButton variant="primary" onClick={() => advance(piece)}>
                {moveTo[next(piece.stage)!]}
              </GlassButton>
            )}
          </>
        }
      >
        {piece && (
          <GlassStack gap={8}>
            <dl className="studio__facts">
              <div><dt>Where</dt><dd><GlassBadge tone={TONES[piece.stage]} dot>{piece.stage}</GlassBadge></dd></div>
              <div><dt>Weight</dt><dd>{grams(piece.weight)}</dd></div>
              <div><dt>Done</dt><dd>{done(piece)}</dd></div>
            </dl>
            {piece.stage !== 'Cracked' && (
              <ol className="studio__steps">
                {STAGES.map((stage, i) => {
                  const now = STAGES.indexOf(piece.stage as (typeof STAGES)[number]);
                  return (
                    <li key={stage} data-state={i < now || piece.stage === 'Ready' ? 'done' : i === now ? 'now' : 'to come'} aria-current={i === now ? 'step' : undefined}>
                      <span aria-hidden="true">{(i < now || piece.stage === 'Ready') && <CheckIcon />}</span>
                      {stage}
                    </li>
                  );
                })}
              </ol>
            )}
            <GlassField label="Note" optional>
              <GlassTextarea
                rows={3}
                value={piece.note}
                placeholder="Anything the next person should know"
                onChange={(e) => setPieces((all) => all.map((p) => (p.id === piece.id ? { ...p, note: e.target.value } : p)))}
              />
            </GlassField>
          </GlassStack>
        )}
      </GlassDrawer>

      <GlassDrawer
        open={panel === 'new'}
        onClose={close}
        title="New piece"
        description="It starts on the pipe. Move it along from the list."
        footer={
          <>
            <GlassButton variant="ghost" onClick={close}>Cancel</GlassButton>
            <GlassButton variant="primary" type="submit" form="new-piece">Add piece</GlassButton>
          </>
        }
      >
        <GlassStack as="form" id="new-piece" gap={6} onSubmit={add}>
          <GlassField label="Name" required>
            <GlassInput data-autofocus name="name" pattern=".*\S.*" autoComplete="off" />
          </GlassField>
          <GlassField label="Maker">
            <GlassSelect name="maker">
              {MAKERS.map((name) => <option key={name}>{name}</option>)}
            </GlassSelect>
          </GlassField>
          <GlassField label="Weight" hint="Grams of glass, roughly." required>
            <GlassInput name="weight" type="number" min={50} max={9000} step={10} defaultValue={400} />
          </GlassField>
          <GlassField label="Note" optional>
            <GlassTextarea name="note" rows={3} />
          </GlassField>
        </GlassStack>
      </GlassDrawer>

      <GlassCommandDialog
        open={panel === 'search'}
        onOpen={() => { setOpenId(null); setPanel('search'); }}
        // Picking something may have opened a drawer already: leave that be.
        onClose={() => setPanel((p) => (p === 'search' ? null : p))}
        label="Search pieces, lehrs and things to do"
        items={commands}
        empty={(query) => <>Nothing called “{query}” in the shop. Try a maker or a lehr.</>}
      />

      <GlassToast open={!!toast} onClose={() => setToast(null)}>{toast}</GlassToast>
    </div>
  );
};

export default Studio;

import { GlassBadge, GlassPanel, GlassTable } from 'glass-design-system';
import type { GlassTone } from 'glass-design-system';

const SERVICES = [
  { name: 'snippets-api', port: 3001, uptime: 86400 * 12, memory: 182, status: 'Running' },
  { name: 'postgres', port: 5432, uptime: 86400 * 41, memory: 412, status: 'Running' },
  { name: 'docs', port: 5173, uptime: 5400, memory: 96, status: 'Building' },
  { name: 'worker', port: 3010, uptime: null, memory: null, status: 'Stopped' },
];

const TONES: Record<string, GlassTone> = { Running: 'success', Building: 'light', Stopped: 'neutral' };
const uptime = (s: number | null) => (s === null ? 'Not running' : s < 86400 ? `${(s / 3600).toFixed(1)} h` : `${Math.round(s / 86400)} days`);

const Sorting = () => (
  <GlassPanel padding="none" radius="card">
    <GlassTable
      caption="Services"
      rowKey="name"
      rows={SERVICES}
      defaultSort={{ key: 'memory', direction: 'desc' }}
      columns={[
        { key: 'name', header: 'Name', sortable: true },
        { key: 'status', header: 'Status', sortable: true, cell: (s) => <GlassBadge tone={TONES[s.status]} dot>{s.status}</GlassBadge> },
        { key: 'port', header: 'Port', align: 'end', sortable: true },
        { key: 'uptime', header: 'Uptime', align: 'end', sortable: 'desc', cell: (s) => uptime(s.uptime) },
        { key: 'memory', header: 'Memory', align: 'end', sortable: 'desc', cell: (s) => (s.memory === null ? 'None' : `${s.memory} MB`) },
      ]}
    />
  </GlassPanel>
);

export default Sorting;

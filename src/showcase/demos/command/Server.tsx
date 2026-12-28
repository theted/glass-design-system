import { useEffect, useState } from 'react';
import { GlassCommand, GlassPanel } from 'glass-design-system';
import type { GlassCommandItem } from 'glass-design-system';

const LIBRARY = ['react', 'react-dom', 'react-router', 'redux', 'remix', 'rollup', 'rxjs', 'ramda', 'vite', 'vitest', 'vue', 'valibot', 'zod', 'zustand'];

/** Stands in for a request: the matches, half a second later. */
const search = (query: string) =>
  new Promise<GlassCommandItem[]>((resolve) => {
    const hits = LIBRARY.filter((name) => name.includes(query.toLowerCase())).map((name) => ({ id: name, label: name }));
    setTimeout(() => resolve(hits), 500);
  });

const Server = () => {
  const [query, setQuery] = useState('');
  const [found, setFound] = useState<{ query: string; items: GlassCommandItem[] }>({ query: '', items: [] });

  useEffect(() => {
    if (!query) return;
    let current = true;
    void search(query).then((items) => current && setFound({ query, items }));
    return () => {
      current = false;
    };
  }, [query]);

  return (
    <div style={{ width: 'min(100%, 26rem)', marginInline: 'auto' }}>
      <GlassPanel intensity="strong" radius="sheet" padding="none">
        <GlassCommand
          label="Search packages"
          placeholder="Search packages, try “re”"
          filter={false}
          query={query}
          onQueryChange={setQuery}
          items={query ? found.items : []}
          loading={query !== '' && query !== found.query}
        />
      </GlassPanel>
    </div>
  );
};

export default Server;

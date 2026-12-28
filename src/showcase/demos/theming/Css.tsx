import type { CSSProperties } from 'react';

// The knobs are plain CSS custom properties, so any element can retune the
// glass inside it, with or without React:
//
//   :root        { --glass-blur: 24px; }
//   .sidebar     { --glass-opacity: 0.9; --glass-padding: 0.7; }
//   .danger-zone { --glass-hue: 20; --light-hue: 30; }
//
// The two hues, the roundness and the shadow feed derived tokens, so set those
// on :root or on an element with class="glass-scope". The rest apply anywhere.
const ThemingCss = () => {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', justifyContent: 'center' }}>
      <div className="glass glass--pad-sm" style={{ '--glass-blur': '4px' } as CSSProperties}>
        <p className="glass-label">--glass-blur: 4px</p>
      </div>
      <div className="glass glass--pad-sm" style={{ '--glass-opacity': 1 } as CSSProperties}>
        <p className="glass-label">--glass-opacity: 1</p>
      </div>
      <div className="glass glass--pad-sm" style={{ '--glass-padding': 0.5 } as CSSProperties}>
        <p className="glass-label">--glass-padding: 0.5</p>
      </div>
      <div className="glass-scope" style={{ '--glass-hue': 20, '--light-hue': 30 } as CSSProperties}>
        <div className="glass glass--pad-sm glass--glow">
          <p className="glass-label">--glass-hue: 20</p>
        </div>
      </div>
    </div>
  );
};

export default ThemingCss;

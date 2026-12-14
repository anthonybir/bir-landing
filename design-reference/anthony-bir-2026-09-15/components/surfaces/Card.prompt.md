Use `Card` for work entries, notes, and any grouped content.

```jsx
<Card interactive><Eyebrow>2026</Eyebrow><h3>Operating rhythm</h3></Card>
<Card tone="paper" ground="ink">…</Card>   // inside an ink band
```

Soft surface: hairline edge plus a whisper extrusion (`--shadow-soft`); hover deepens it and rises 1px. `tone="sunken"` is debossed (inset). Set `ground="ink"` when the card sits on an ink band so the shadow pair matches. Radius stays 3px. Never add a coloured left border.

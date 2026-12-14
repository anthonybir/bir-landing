Use `Button` for any call to action; labels are uppercase and letterspaced, never sentence case.

```jsx
<Button variant="primary" size="lg" iconRight={<Icon name="arrow-right" />}>Start a conversation</Button>
<Button variant="secondary">Read the work</Button>
```

Variants: `primary` (ink fill), `secondary` (soft paper, hairline), `ghost` (text only, flat), `inverse` (paper fill, for ink bands). Sizes sm/md/lg. Two-word labels are the house style. Soft surface: primary, secondary and inverse carry a whisper extrusion; hover deepens it and the ink; press inverts it to a deboss. Ghost stays flat and nudges down 1px.

const DS = () => window.AnthonyBirDesignSystem_d6672c;
const Button = (props) => React.createElement(DS().Button, props, props && props.children);
const Icon = (props) => React.createElement(DS().Icon, props, props && props.children);
const Eyebrow = (props) => React.createElement(DS().Eyebrow, props, props && props.children);
const Rule = (props) => React.createElement(DS().Rule, props, props && props.children);
const Card = (props) => React.createElement(DS().Card, props, props && props.children);
const Pullquote = (props) => React.createElement(DS().Pullquote, props, props && props.children);
const Logo = (props) => React.createElement(DS().Logo, props, props && props.children);

const section = { maxWidth: 'var(--container-page)', margin: '0 auto', padding: '0 var(--gutter-page)' };

function Home({ go }) {
  const pillars = [
    { icon: 'users-three', label: 'People', body: 'Teams that keep their standards when the founder leaves the room.' },
    { icon: 'lightbulb', label: 'Ideas', body: 'Concepts pushed until they are simple enough to be repeated.' },
    { icon: 'blueprint', label: 'Systems', body: 'The operating rhythm that turns intent into shipped work.' }
  ];
  return (
    <div>
      <section style={{ ...section, paddingTop: 'var(--space-10)', paddingBottom: 'var(--space-9)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.25fr .75fr', gap: 'var(--space-9)', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
            <Eyebrow spacing="signature">Director · Builder</Eyebrow>
            <h1 style={{ fontSize: 'var(--text-display-1)', lineHeight: 'var(--leading-tight)' }}>
              Builder of people, ideas and a brighter tomorrow
            </h1>
            <Rule width={72} />
            <p style={{ maxWidth: 'var(--measure-body)', fontSize: 'var(--text-body-lg)', color: 'var(--text-secondary)' }}>
              I lead teams and build the systems that let them do their best work — strategy, people, products, and the
              greater possibilities that follow.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
              <Button size="lg" onClick={() => go('contact')} iconRight={<Icon name="arrow-right" />}>Start a conversation</Button>
              <Button size="lg" variant="secondary" onClick={() => go('work')}>See the work</Button>
            </div>
          </div>
          <Logo variant="stacked-ink" base="../.." height="auto" style={{ width: '100%', maxWidth: 340, height: 'auto', alignSelf: 'center', margin: '0 auto' }} />
        </div>
      </section>

      <section style={{ background: 'var(--surface-ink)', padding: 'var(--space-9) 0' }}>
        <div style={{ ...section, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-7)' }}>
          {pillars.map((p) => (
            <Card key={p.label} tone="ink" ground="ink" padding="var(--space-6)" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <Icon name={p.icon} size={26} color="var(--ink-200)" />
              <Eyebrow tone="inverse" spacing="eyebrow">{p.label}</Eyebrow>
              <p style={{ color: 'var(--ink-100)', fontSize: 'var(--text-body)' }}>{p.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section style={{ ...section, padding: 'var(--space-9) var(--gutter-page)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-9)', alignItems: 'center' }}>
          <Pullquote attribution="Operating note, 2026">Systems outlive enthusiasm.</Pullquote>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            {[['14', 'Teams led'], ['3', 'Countries'], ['08', 'Years directing'], ['∞', 'Greater possibilities']].map(([n, l]) => (
              <Card key={l} padding="var(--space-5)">
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-light)', fontSize: '40px', lineHeight: 1 }}>{n}</div>
                <div style={{ marginTop: 10, font: 'var(--type-eyebrow)', letterSpacing: 'var(--track-eyebrow)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{l}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
Object.assign(window, { Home });

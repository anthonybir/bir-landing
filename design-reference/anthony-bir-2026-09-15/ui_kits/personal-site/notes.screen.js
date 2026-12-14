const DS = () => window.AnthonyBirDesignSystem_d6672c;
const Eyebrow = (props) => React.createElement(DS().Eyebrow, props, props && props.children);
const Rule = (props) => React.createElement(DS().Rule, props, props && props.children);
const Card = (props) => React.createElement(DS().Card, props, props && props.children);
const Icon = (props) => React.createElement(DS().Icon, props, props && props.children);
const Button = (props) => React.createElement(DS().Button, props, props && props.children);
const Field = (props) => React.createElement(DS().Field, props, props && props.children);
const Input = (props) => React.createElement(DS().Input, props, props && props.children);
const Checkbox = (props) => React.createElement(DS().Checkbox, props, props && props.children);

const NOTES = [
  { date: '12 Aug 2026', title: 'Write the hiring bar down', read: '4 min', body: 'A standard that only lives in your head is a preference, not a bar.' },
  { date: '30 Jun 2026', title: 'Meetings are a product', read: '6 min', body: 'Agenda, owner, decision. If one is missing, cancel it and send a note instead.' },
  { date: '14 May 2026', title: 'Delegate the decision, not the task', read: '5 min', body: 'Handing over work without the authority to choose is just supervision.' }
];

function Notes() {
  const [sent, setSent] = React.useState(false);
  return (
    <div style={{ maxWidth: 'var(--container-page)', margin: '0 auto', padding: 'var(--space-9) var(--gutter-page)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr .6fr', gap: 'var(--space-9)', alignItems: 'start' }}>
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginBottom: 'var(--space-7)' }}>
            <Eyebrow>Notes</Eyebrow>
            <h1 style={{ fontSize: 'var(--text-display-2)' }}>Working in the open</h1>
            <Rule width={72} />
          </div>
          <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
            {NOTES.map((n) => (
              <article key={n.title} style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: 'var(--space-5)',
                display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
                  <Eyebrow spacing="caps">{n.date}</Eyebrow>
                  <span style={{ font: 'var(--type-mono)', fontSize: 11, color: 'var(--text-muted)' }}>{n.read}</span>
                </div>
                <h3 style={{ fontSize: 'var(--text-title)' }}>{n.title}</h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: 'var(--measure-body)' }}>{n.body}</p>
                <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: 0,
                  font: 'var(--type-eyebrow)', letterSpacing: 'var(--track-eyebrow)', textTransform: 'uppercase' }}>
                  Read the note <Icon name="arrow-right" size={14} />
                </a>
              </article>
            ))}
          </div>
        </div>
        <Card tone="sunken" padding="var(--space-6)" style={{ position: 'sticky', top: 100 }}>
          <Eyebrow>One note a month</Eyebrow>
          <h3 style={{ fontSize: 'var(--text-subtitle)', marginTop: 12 }}>No cadence, no filler</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)', marginTop: 10 }}>
            I write when something is worth writing. Unsubscribe in one click.
          </p>
          <div style={{ marginTop: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <Field label="Email"><Input type="email" placeholder="you@company.com" /></Field>
            <Checkbox label="I'd also like the occasional talk invite" />
            <Button fullWidth onClick={() => setSent(true)}>{sent ? 'Subscribed' : 'Subscribe'}</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
Object.assign(window, { Notes });

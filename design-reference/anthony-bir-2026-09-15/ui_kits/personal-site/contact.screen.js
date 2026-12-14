const DS = () => window.AnthonyBirDesignSystem_d6672c;
const Eyebrow = (props) => React.createElement(DS().Eyebrow, props, props && props.children);
const Rule = (props) => React.createElement(DS().Rule, props, props && props.children);
const Card = (props) => React.createElement(DS().Card, props, props && props.children);
const Icon = (props) => React.createElement(DS().Icon, props, props && props.children);
const Button = (props) => React.createElement(DS().Button, props, props && props.children);
const Field = (props) => React.createElement(DS().Field, props, props && props.children);
const Input = (props) => React.createElement(DS().Input, props, props && props.children);
const Textarea = (props) => React.createElement(DS().Textarea, props, props && props.children);
const Select = (props) => React.createElement(DS().Select, props, props && props.children);
const Switch = (props) => React.createElement(DS().Switch, props, props && props.children);
const Dialog = (props) => React.createElement(DS().Dialog, props, props && props.children);
const Logo = (props) => React.createElement(DS().Logo, props, props && props.children);

function Contact() {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ maxWidth: 'var(--container-page)', margin: '0 auto', padding: 'var(--space-9) var(--gutter-page)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '.8fr 1.2fr', gap: 'var(--space-9)', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <Logo variant="signet-alpha" base="../.." height={72} />
          <Eyebrow>Contact</Eyebrow>
          <h1 style={{ fontSize: 'var(--text-display-3)' }}>Tell me what you are building</h1>
          <Rule width={72} />
          <p style={{ color: 'var(--text-secondary)' }}>
            Advisory, board work, and the occasional talk. I read everything and reply within a week.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
            {[['envelope-simple', 'hello@anthonybir.com'], ['linkedin-logo', 'in/anthonybir'], ['compass', 'Asunción · remote']].map(([ic, txt]) => (
              <div key={txt} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)' }}>
                <Icon name={ic} size={17} color="var(--text-muted)" />{txt}
              </div>
            ))}
          </div>
        </div>
        <Card padding="var(--space-7)">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
            <Field label="Name" required><Input placeholder="Your name" /></Field>
            <Field label="Email" required><Input type="email" placeholder="you@company.com" /></Field>
            <Field label="Topic"><Select placeholder="Choose a topic" options={['Advisory', 'Board work', 'Speaking', 'Something else']} /></Field>
            <Field label="Timing"><Select placeholder="When" options={['This quarter', 'Next quarter', 'Exploring']} /></Field>
            <Field label="What are you building?" style={{ gridColumn: '1 / -1' }}>
              <Textarea rows={5} placeholder="A paragraph is plenty." />
            </Field>
            <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-5)' }}>
              <Switch label="Happy to be added to the monthly note" defaultChecked />
              <Button iconRight={<Icon name="arrow-right" />} onClick={() => setOpen(true)}>Send</Button>
            </div>
          </div>
        </Card>
      </div>
      <Dialog open={open} eyebrow="Received" title="Thank you — your note is in" onClose={() => setOpen(false)}
        footer={<Button size="sm" onClick={() => setOpen(false)}>Close</Button>}>
        I reply within a week. If it is urgent, say so in the subject line and I will move faster.
      </Dialog>
    </div>
  );
}
Object.assign(window, { Contact });

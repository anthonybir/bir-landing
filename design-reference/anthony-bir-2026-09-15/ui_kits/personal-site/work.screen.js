const DS = () => window.AnthonyBirDesignSystem_d6672c;
const Eyebrow = (props) => React.createElement(DS().Eyebrow, props, props && props.children);
const Rule = (props) => React.createElement(DS().Rule, props, props && props.children);
const Card = (props) => React.createElement(DS().Card, props, props && props.children);
const Tag = (props) => React.createElement(DS().Tag, props, props && props.children);
const Badge = (props) => React.createElement(DS().Badge, props, props && props.children);
const Icon = (props) => React.createElement(DS().Icon, props, props && props.children);
const Tabs = (props) => React.createElement(DS().Tabs, props, props && props.children);

const workSection = { maxWidth: 'var(--container-page)', margin: '0 auto', padding: 'var(--space-9) var(--gutter-page)' };

const ENTRIES = [
  { year: '2026', title: 'Operating rhythm for a scaling team', discipline: 'Systems', status: 'Current', body: 'A weekly cadence, one page of metrics, and a hiring bar written down.' },
  { year: '2025', title: 'Leadership programme, three countries', discipline: 'People', status: 'Shipped', body: 'Managers trained on the same standards, in their own language and market.' },
  { year: '2024', title: 'Product portfolio review', discipline: 'Strategy', status: 'Shipped', body: 'Twenty-one initiatives reduced to four, with owners and dates attached.' },
  { year: '2023', title: 'Service blueprint and handover', discipline: 'Products', status: 'Shipped', body: 'Front-of-house and back-of-house mapped end to end, then handed to the team.' }
];

function Work() {
  const [filter, setFilter] = React.useState('All');
  const list = filter === 'All' ? ENTRIES : ENTRIES.filter((e) => e.discipline === filter);
  return (
    <div style={workSection}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginBottom: 'var(--space-7)' }}>
        <Eyebrow>Selected work</Eyebrow>
        <h1 style={{ fontSize: 'var(--text-display-2)' }}>Strategy, people, products</h1>
        <Rule width={72} />
      </div>
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-6)' }}>
        {['All', 'Strategy', 'People', 'Products', 'Systems'].map((t) => (
          <Tag key={t} selected={filter === t} onClick={() => setFilter(t)}>{t}</Tag>
        ))}
      </div>
      <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
        {list.map((e) => (
          <Card key={e.title} interactive padding="var(--space-6)">
            <div style={{ display: 'grid', gridTemplateColumns: '96px 1fr auto', gap: 'var(--space-6)', alignItems: 'start' }}>
              <div style={{ font: 'var(--type-mono)', color: 'var(--text-muted)', paddingTop: 6 }}>{e.year}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <h3 style={{ fontSize: 'var(--text-subtitle)' }}>{e.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)', maxWidth: 'var(--measure-body)' }}>{e.body}</p>
                <Eyebrow spacing="caps">{e.discipline}</Eyebrow>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                <Badge tone={e.status === 'Current' ? 'ink' : 'outline'}>{e.status}</Badge>
                <Icon name="arrow-up-right" size={18} color="var(--text-muted)" />
              </div>
            </div>
          </Card>
        ))}
      </div>
      <div style={{ marginTop: 'var(--space-8)' }}>
        <Tabs items={['Approach', 'Advisory', 'Speaking']} />
        <p style={{ marginTop: 'var(--space-5)', color: 'var(--text-secondary)', maxWidth: 'var(--measure-body)' }}>
          Engagements start with two weeks of listening, then a written plan. Nothing moves before the plan is agreed.
        </p>
      </div>
    </div>
  );
}
Object.assign(window, { Work });

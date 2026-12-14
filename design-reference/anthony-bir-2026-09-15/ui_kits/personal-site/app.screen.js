const DS = () => window.AnthonyBirDesignSystem_d6672c;
const SiteHeader = (props) => React.createElement(DS().SiteHeader, props, props && props.children);
const SiteFooter = (props) => React.createElement(DS().SiteFooter, props, props && props.children);
const NAV = [{ value: 'home', label: 'Home' }, { value: 'work', label: 'Work' }, { value: 'notes', label: 'Notes' }, { value: 'contact', label: 'Contact' }];

function App() {
  const [screen, setScreen] = React.useState('home');
  const Screen = { home: window.Home, work: window.Work, notes: window.Notes, contact: window.Contact }[screen] || (() => null);
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteHeader base="../.." items={NAV} active={screen} onNavigate={setScreen}
        cta={{ label: 'Get in touch', onClick: () => setScreen('contact') }} />
      <main key={screen} className="reveal" style={{ flex: 1 }}><Screen go={setScreen} /></main>
      <SiteFooter base="../.." links={[{ label: 'LinkedIn' }, { label: 'Email' }, { label: 'Résumé' }]} />
    </div>
  );
}
window.__abMount = () => {
  const el = document.getElementById('root');
  if (!window.__abRoot) window.__abRoot = ReactDOM.createRoot(el);
  window.__abRoot.render(<App />);
};

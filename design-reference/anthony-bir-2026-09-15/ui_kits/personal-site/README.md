# UI kit — Personal site

Four click-through screens for anthonybir.com, composed entirely from this design system's primitives.

| File | Screen | Notes |
| --- | --- | --- |
| `index.html` | Shell | Loads `styles.css`, Phosphor Light, the compiled bundle, then each screen. Registered as a `@dsCard` and a starting point. |
| `app.screen.js` | Router | `SiteHeader` + `SiteFooter`, screen state, reveal animation on screen change. |
| `home.screen.js` | Home | Display-serif hero with the stacked lockup, ink pillar band (People / Ideas / Systems), pull quote + figure cards. |
| `work.screen.js` | Work | Tag filter over a hairline-separated entry list, plus `Tabs`. |
| `notes.screen.js` | Notes | Writing index with a sticky subscribe card. |
| `contact.screen.js` | Contact | Two-column form with confirmation `Dialog`. |

Interactions that work: nav between all four screens, the header CTA jumps to Contact, work filter tags, tabs, subscribe button, contact submit → dialog.

Content is illustrative. The identity lines (`Director · Builder`, `People · Ideas · Systems`, `Builder of people, ideas and a brighter tomorrow`) are verbatim from the supplied identity sheet; everything else is placeholder copy written in the brand voice and should be replaced with Anthony's real work.

Screen files use the `.screen.js` extension on purpose: the design-system compiler bundles every `.jsx` in the project, and these screens must load only in this page. `<script type="text/babel">` transforms any extension.

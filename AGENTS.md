# AGENTS.md · BIR Landing

## Role

Develop Anthony Bir's personal site at [bir.com.py](https://bir.com.py). The home presents his introduction, career, and contact links; ABN is an affiliation with existing service pages. Use `README.md` for the current site structure and design system, and `docs/positioning-strategy.md` for messaging authority. This public site has no authenticated users or database.

## Quality and Authority

- The approved Anthony Bir identity, local tokens, and shared components own this site's design. Use the design-system section of `README.md` for its rules. For visual reference, use `design-reference/README.md` and its September 2026 kit; the kit is scoped to this personal site and does not override the current implementation or copy authority.
- Ask before changing approved positioning or visual direction. Proceed with routine copy, accessibility, and layout corrections within those decisions.
- Verify affected behavior and rendered changes proportionately. Follow the verification commands in `README.md`; production claims require live evidence.

## Workspace

**Stack**: Next.js 16 + React 19 + Tailwind CSS v4 + Resend (contact email) + Vercel Analytics, deployed on Vercel. No database, no auth.

**Design tokens**: `src/app/globals.css`; reuse existing shared components.

**Content**: `content/blog/` holds posts. `docs/positioning-strategy.md` is the messaging SSOT. Read it before writing or editing any user-facing copy.

**Package manager**: pnpm (`pnpm-lock.yaml`). Never npm or yarn.

## Required env

| Key | Purpose |
|-----|---------|
| `RESEND_API_KEY` | Contact form delivery |

Full shape: see `.env.local.example`

## Working Style

- Preserve Spanish on the main site and English on `/en`.
- No database means no migration, RLS, or type-generation workflow. The Supabase conventions in `SHARED_PATTERNS.md` do not apply here.

## Tools

| Task | Command |
|------|---------|
| Dev server | `pnpm dev` |
| Build | `pnpm build` |
| Lint | `pnpm lint` |
| Start (prod) | `pnpm start` |

## Experience Standards

- Cut taglines, helper text and secondary labels. If a screen needs them to make sense, fix the layout.
- Always make the best decision to elevate all three: user experience (UX), developer experience (DX), and agent experience (AX), without breaking existing behavior.

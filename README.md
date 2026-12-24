# work.thearcades.me

The source for [work.thearcades.me](https://work.thearcades.me), Austen
Tucker-Crowder's portfolio: case studies, build notes, a résumé, and a few
interactive toys. It is a Next.js site deployed on Vercel.

## Run it

Requires Node 22.

```bash
npm ci
npm run dev        # http://localhost:3000
```

No environment variables are needed to browse the site locally. Newsletter signup
and analytics stay off until they are configured.

## Check it

```bash
npm run lint
npm test
npm run build
```

The build also checks that the published résumé files match their source. CI
additionally rebuilds the résumé, which needs Python with
`requirements-resume.txt` and Poppler.

## Where things are

| Path | Contents |
|---|---|
| `app/`, `components/` | Pages, API routes and UI |
| `content/blog/` | Posts in Markdown; see [authoring](content/README.md) |
| `content/resume/`, `lib/resume/` | Résumé facts and the code that builds each edition |
| `data/toys/` | Interactive stories |
| `docs/` | Design, analytics and editorial notes |

Two parts worth a look:

- **The résumé is data.** One factual record produces every edition, and checks
  fail if the published files drift from it. Start with the
  [document contract](docs/resume-document-contract.md) and
  [workflow](docs/resume-editorial-workflow.md).
- **Decisions are written down.** The [iteration log](docs/iteration-log.md) records
  what changed, why, and what was left unverified.

## Deployment

Pushes to `main` deploy to production. Other branches get preview deployments.

## License

No license has been chosen for this site's code. The writing, résumé and artwork are
© Austen Tucker-Crowder, all rights reserved. Exceptions carry their own terms:
[Message in a Bottle](public/toys/message-in-a-bottle/LICENSE) and the
[Atkinson Hyperlegible font](assets/fonts/OFL.txt).

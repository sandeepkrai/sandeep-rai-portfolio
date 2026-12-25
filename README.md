# Sandeep Rai Portfolio

An immersive, responsive engineering portfolio built with React and Vite.

## SHIVOHAM Wedding Invitation

The cinematic TypeScript invitation lives at `/invitation/`. See [its setup and content guide](invitation/README.md) for configuration, RSVP backend integration, audio/assets, accessibility, and static deployment instructions.

## UPSI Prep

Open `/upsi/` for the independent UP Police Sub-Inspector (Civil Police) study desk. The 12-week plan starts on first visit and uses Indian calendar days. Topic bookmarks, personal flashcards, task checks, missed questions and mock results are saved in this browser only. Daily questions and drills use original practice material. The full mock tracker requires a separate 160-question paper.

Edit [lessons and references](src/upsi/curriculum.ts) and append [practice questions](src/upsi/questions.ts) to expand the library. When a new notice appears, check the [UPPRPB notice board](https://uppbpb.gov.in/Home/Notice) and update the exam guide, dates, syllabus, score calculations and physical standards together.

## Local development

Use Node.js 22 LTS (22.13 or newer) and npm. Install from the committed lockfile:

```powershell
npm ci
npm run dev
```

In Windows PowerShell, if `npm.ps1` is blocked by the execution policy, use `npm.cmd` in place of `npm`.

Open the local URL printed by Vite. The portfolio is at `/`, with separate pages at `/wifey/`, `/invitation/` and `/upsi/`.

No environment variables are required to start. The current RSVP configuration uses FormSubmit by default, so don't submit the form from localhost unless you've configured a test endpoint in `.env.local`. See the [RSVP setup guide](invitation/README.md#rsvp-backend-contract).

## Local checks

```powershell
npm run test:invitation
npm run test:upsi
npm run lint
npm run build
```

The build runs the TypeScript check. To run it on its own, use `npm run typecheck`.

## Production build

```powershell
npm run build
npm run preview
```

The production output is written to `dist/`.

## Deployment

The site is hosted on Azure Static Web Apps. Pushes to `main` are deployed by GitHub Actions after the Azure deployment workflow and repository secret are configured.

Infrastructure is defined in `infra/` using Bicep. The Azure Static Web App uses the Free hosting plan with managed HTTPS.

### Custom domain

The intended primary address is `https://raisandeep.in`, with `www.raisandeep.in` also bound to the existing Static Web App. DNS remains hosted at GoDaddy.

| Type | Name | Target |
| --- | --- | --- |
| A | @ | 20.187.235.169 |
| CNAME | www | lemon-flower-0a1673100.7.azurestaticapps.net |
| TXT | @ | Azure-generated ownership verification value, managed in GoDaddy |

The A record uses the app's `stableInboundIP`; verify that property before changing the target. This root-domain configuration routes through a regional Azure endpoint. GoDaddy domain forwarding must remain disabled so the custom hostname stays in the address bar.

Azure manages TLS certificates. After both bindings show **Validated**, select `raisandeep.in` under **Custom domains** and use **Set default** to redirect alternate hostnames to it. DNS caches and Azure validation may take time to update; do not bypass certificate validation while testing.

The deployment workflow allows analytics on both custom hostnames and the original Azure hostname. Browser automation logs are ignored and must not be committed.
# Simplify kubekub.com

Date: 2026-12-27
Status: design agreed in conversation. Juan asked for implementation to start as soon as this was written.

## Intent

kubekub.com should win freelance projects in one specialty: taking AI agents to production on Kubernetes with
open source. It is presented as a company site, Kubekub, not as a personal page.

First reader: a platform lead or CTO who may hire Kubekub directly. Their company already runs Kubernetes and has
agents that work in a demo, but nobody approves them for production, because it is not clear who can call which model
or tool, with whose permissions, or how to trace what happened.

## Goals

- The reader recognises their problem and what Kubekub does about it from the home page alone.
- The home page talks about AI platforms, agentgateway, and how the platform helps with the EU AI Act.
- The blueprint stays as its own page, with the look and diagram it has today.
- Few pages, short texts, English and Spanish.

## Non-goals

- New blog posts, case studies, a contact backend, a new visual identity, changes to hosting.

## Anti-goals

- A CV: no CV download, job timeline, skills list, photo or About page.
- Suggesting a team, a product, a SaaS or a managed service.
- Claiming that a platform makes a company compliant with the EU AI Act.
- Presenting past employers as Kubekub customers.
- Presenting MLflow or Kubeflow as proven experience.

## Approaches considered

| Approach | Trade-off |
|---|---|
| A. One home page with the whole story, plus blueprint, blog and contact | Simplest to read and maintain. Less room for detail. |
| B. Small company site with Services, Work and About pages | More room, but more pages in two languages. Easily complicated again. |
| C. Blueprint as the home page | Distinctive, but shows technology before the problem. |

Chosen: A, adjusted. Juan ruled out C and an "about me" site, and asked for a company voice.

## Pages

| Page | Change |
|---|---|
| `/` | Rewritten |
| `/blueprint` | Same look. Content updated |
| `/blog`, posts, tags, RSS | Unchanged |
| `/contact` | Reduced to email, LinkedIn, location and who is behind Kubekub |
| `/technical`, `/emerging-patterns` | Removed, redirect to `/blueprint` |
| `/team` | Removed, redirects to `/contact` |
| `/landing/*` | Template demos, removed without redirect |

The same applies under `/es`. The menu is Blueprint, Blog, Contact, plus the language and theme switches.

## Home page, in order

1. **Headline:** Kubekub takes your AI agents to production on Kubernetes. Buttons: Let's talk, See the blueprint.
2. **The problem:** three questions nobody can answer when agents only work in a demo.
3. **The AI platform:** gateway (agentgateway), runtime (kagent, agent-substrate), identity (Keycloak, OpenFGA),
   operations (Argo CD, OpenTelemetry). Link to the blueprint. One line says MLflow and Kubeflow are being explored.
4. **EU AI Act:** what the Act asks for next to what the platform provides, for logging (Art. 12), human oversight
   (Art. 14), and robustness and cybersecurity (Art. 15). It says these articles apply to high-risk systems, and that
   classification and legal compliance stay with the client. No deadlines, because they have been moving.
5. **How it works:** Design, Build, Hand over.
6. **Experience behind Kubekub:** three results, from Hexagon, Roche and Docplanner.
7. **Contact:** one call to action.

## Blueprint changes

- Agentic layer: add agent-substrate. Identity layer: OpenFGA replaces the generic "Authorization Policies" card.
- Add a small "Exploring" group with MLflow and Kubeflow, visibly separate from the rest.
- Remove "our customers", "battle-tested" and similar claims from the intro.

## Voice

- The subject is "Kubekub", never "we" or "our team". The footer says it is a freelance practice and names Juan.
- Short, direct sentences. No hype, no em dashes. Spanish texts use correct accents.

## Constraints

- The repository is public. The lab repository is private, so the site does not link to it.
- `docs/` is the published build output and is emptied on each build. Build with `make build-docs`, which restores
  `CNAME` and `.nojekyll`. Specs live in `specs/` for the same reason.
- GitHub Pages is static, so redirects are generated HTML pages.

## Decided by the builder, open to correction

- The contact form is removed. It only opened the visitor's email program, so a direct email link does the same.
- Both home pages share one component, with the texts for each language side by side in one file.
- The page language is set to Spanish on `/es` pages. Today every page declares English.

## Done when

- The build passes, and lint and type checks report nothing new compared with before.
- No page links to a removed page, and old URLs redirect.
- The sitemap has no demo pages.
- Home, blueprint and contact have been looked at in both languages, on desktop and mobile, in light and dark.

# Kanalpreet Kaur | AI Engineering Portfolio

**LLM systems · Agentic AI · Voice AI**

I build AI systems where people can check how a decision was made. In RegMind AI, that means tracing an answer to a policy clause. In BimaCheck AI, it means comparing what a customer said with the terms of their insurance policy.

I'm open to AI engineering internships and entry-level roles. [LinkedIn](https://www.linkedin.com/in/kanalpreet-kaur-479079327) · [Email](mailto:kanalpreetk@gmail.com)

## Featured projects

| Project | Engineering focus | Demo |
| --- | --- | --- |
| [EcoHealth](https://github.com/Kanalpreet/ecohealth) | A deterministic engine scores personal climate risk. AI agents explain which environmental factors drove the score. | [Open app](https://ecohealth-brown.vercel.app/) |
| [BimaCheck AI](https://github.com/vanshbhutani1405/BimaCheck-AI) | A Hindi and Hinglish voice agent checks customers' understanding of insurance terms. Python rules flag discrepancies in the transcript. | [Watch video](https://drive.google.com/file/d/1TAusRqTyDXUOVc6B8ZZrA96CHAvCHkU9/view?usp=drivesdk) |
| [RegMind AI](https://github.com/Kanalpreet/regmind-ai) | Hybrid search combines keyword and vector results to answer regulatory questions and identify policy conflicts with citations. | [Open app](https://regmind-ai.vercel.app/) |

## Run the portfolio locally

This repository contains the static Astro site. Each featured project has its own repository linked above. The portfolio runs without API keys.

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. To update the profile, project descriptions, or demo links, edit [site.ts](src/data/site.ts). The homepage and case studies share [ProjectLinks.astro](src/components/ProjectLinks.astro). The [resume page](src/pages/resume.astro) is available at `/resume`.

## Check and deploy

| Command | Purpose |
| --- | --- |
| `npm test` | Run JSON-LD serialization tests. |
| `npm run audit` | Check dependencies for known vulnerabilities at low severity and above. |
| `npm run build` | Run Astro diagnostics and generate the static site in `dist/`. |
| `npm run preview` | Preview the production build locally. |

[GitHub Actions](.github/workflows/ci.yml) runs the tests, audit, and build on pull requests and pushes to `main`.

For Vercel, import the repository with the Astro preset, use the repository root, and build with `npm run build`. The [Astro configuration](astro.config.mjs) uses Vercel's production URL for canonical links and the sitemap. Set `SITE_URL` to the full public origin if you use a custom domain.

## Credits

Adapted from LatentFolio Free, an MIT-licensed template by [Dharani Eswaramurthi](https://github.com/Dharani-Eswaramurthi). See [third-party notices](THIRD_PARTY_NOTICES.md) for fonts, icons, and dependencies.

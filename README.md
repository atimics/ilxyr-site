# ilXyr experiment guide

The public GitHub Pages guide for ilXyr experiments, protocol state, grounded baselines, and the
first forward research cycle.

## Local development

Node.js 22.13 or newer is required.

```bash
npm ci
npm run dev
```

## Validation

```bash
npm test
npm run lint
GITHUB_PAGES=true npm run build:pages
```

The Pages build exports to `out/` with the `/ilxyr-site` base path. The workflow in
`.github/workflows/deploy-pages.yml` publishes the static export through GitHub Pages.

## Content policy

The guide distinguishes completed protocol proofs, grounded evidence, blocked reports, and future
experiments. Missing source artifacts must remain visibly blocked; a published report alone is not
described as registered evidence.

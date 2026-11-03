# Dan Kibiwott Portfolio

My personal website, built with Next.js, TypeScript, Tailwind CSS, and MDX.

## Local Development

```bash
yarn install
yarn dev
```

## Checks

```bash
yarn typecheck
yarn build
```

## Content

- Project and reading data lives in `lib/constants.ts`.
- Homepage project summaries are derived from catalogue entries marked `featured`.
- Current stack groups also live in `lib/constants.ts`; verify project stacks against their source manifests when updating them.
- Articles live in `app/writing/_articles`.
- Public images live in `public`.

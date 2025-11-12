# MDX Rendering Comparison

Compare MDXRemote (RSC) vs MDXClient rendering in Next.js 15.

## Quick Start

```bash
pnpm install
pnpm build
pnpm start
```

Visit `/server` for MDXRemote or `/client` for MDXClient.

## Performance

Check browser console for render time comparisons. Both routes use server-side syntax highlighting with Shiki.

## Tech Stack

- Next.js 15 (App Router)
- next-mdx-remote-client
- Shiki (syntax highlighting)
- Tailwind CSS v4
- TypeScript

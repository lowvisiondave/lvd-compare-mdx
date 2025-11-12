# MDX Rendering Comparison

Compare MDXRemote (RSC) vs MDXClient rendering approaches in Next.js 15. This project demonstrates the performance differences between server-side and client-side MDX rendering.

## Quick Start

```bash
pnpm install
pnpm build
pnpm start
```

Visit `/server` for MDXRemote or `/client` for MDXClient.

## Bundle Analysis

To analyze bundle sizes and see the difference between approaches:

```bash
pnpm build:analyze
```

This will generate interactive bundle analysis reports showing:
- **Server route**: Minimal bundle size (1.82 kB) - large components excluded
- **Client route**: Larger bundle (23.8 kB) - includes MDX runtime and all components

## Performance Metrics

- **Page Size**: Server (1.82 kB) vs Client (23.8 kB) - **13.1x difference**
- **First Load JS**: Server (121 kB) vs Client (143 kB) - **22 kB overhead**
- **RSC Payload**: Server (~2.5 kB) vs Client (~1.8 kB)

Both routes use server-side syntax highlighting with Shiki.

## Key Differences

| Aspect | Server-Side (MDXRemote) | Client-Side (MDXClient) |
|--------|------------------------|------------------------|
| **Client Bundle** | 1.82 kB | 23.8 kB (22.0 kB overhead) |
| **Large Components** | Excluded from bundle | Included in bundle |
| **Rendering** | 100% Server | SSR + Hydration |
| **Interactivity** | Component-based only | Full React hooks & APIs |
| **RSC Payload** | Larger (~2.5 kB) | Smaller (~1.8 kB) |

## Tech Stack

- Next.js 15 (App Router)
- next-mdx-remote-client
- Shiki (syntax highlighting)
- Tailwind CSS v4
- TypeScript

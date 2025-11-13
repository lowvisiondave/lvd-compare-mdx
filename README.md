# MDX Performance Comparison

Compare overall performance between server-side (MDXRemote) and client-side (MDXClient) MDX rendering in Next.js 15, including bundle sizes, hydration overhead, and rendering strategies.

## Quick Start

```bash
pnpm install
pnpm dev
```

Visit:
- `/server` - Server-side rendering (MDXRemote)
- `/client` - Client-side rendering (MDXClient)

## Bundle Analysis

```bash
pnpm build:analyze
```

## Performance Metrics

- **Page Size**: Server (2.76 kB) vs Client (11.5 kB) - **8.7 kB difference** (4.2x ratio)
- **First Load JS**: Server (122 kB) vs Client (131 kB) - **9 kB overhead** (~7% increase)
- **RSC Payload**: Server (~2.5 kB) vs Client (~1.8 kB) - Server has larger payload but excludes component code
- **Hydration Overhead**: Server (minimal, interactive only) vs Client (higher, all components)

Server-side rendering excludes component code and datasets from the client bundle, reducing initial load time and JavaScript execution. Client-side rendering includes all components for hydration, increasing bundle size and hydration overhead.

## Key Differences

| Aspect | Server-Side (MDXRemote) | Client-Side (MDXClient) |
|--------|------------------------|------------------------|
| **Client Bundle** | 2.76 kB | 11.5 kB (8.7 kB overhead, 4.2x ratio) |
| **Components** | Excluded from bundle | Included in bundle |
| **Rendering** | 100% Server | SSR + Hydration |

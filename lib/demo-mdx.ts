export const demoMDXString = `# MDX Performance Comparison

This document demonstrates the performance differences between **server-side** and **client-side** MDX rendering approaches in Next.js 15.

<Callout type="info" title="What is MDX?">
MDX is a format that lets you seamlessly write JSX in your Markdown documents. You can import components, such as interactive charts or alerts, and embed them within your content.
</Callout>

## Code Examples

### Server-Side Rendering with MDXRemote

Here's how the server route uses MDXRemote for 100% server-side rendering:

\`\`\`typescript:app/server/page.tsx
import { MDXRemote } from "next-mdx-remote-client/rsc";
import { prepareMdx } from "@/lib/prepare-mdx";
import { demoMDXString } from "@/lib/demo-mdx";
import * as MDXComponents from "@/components/mdx-components";

export default async function ServerPage() {
  // For this demo, we use a local MDX string
  // In production, you would fetch MDX from CMS, API, or file system
  const mdxSource = demoMDXString;
  const { source } = await prepareMdx(mdxSource);

  return (
    <MDXRemote
      source={source}
      components={MDXComponents}
    />
  );
}
\`\`\`

**Key points:**
- Uses \`MDXRemote\` from \`next-mdx-remote-client/rsc\` (React Server Component)
- \`prepareMdx()\` pre-highlights code blocks with Shiki on the server
- No client-side JavaScript needed for MDX rendering
- Only interactive components (like Counter) require client JS

### Client-Side Rendering with MDXClient

Here's how the client route uses MDXClient with SSR + hydration:

\`\`\`typescript:app/client/page.tsx
import { MdxContent } from "@/app/client/mdx-content";
import { prepareMdx } from "@/lib/prepare-mdx";
import { demoMDXString } from "@/lib/demo-mdx";
import { serialize } from "next-mdx-remote-client/serialize";

export default async function ClientPage() {
  // For this demo, we use a local MDX string
  // In production, you would fetch MDX from CMS, API, or file system
  const mdxSource = demoMDXString;
  const { source } = await prepareMdx(mdxSource);
  const compiledMdx = await serialize({ source });

  return <MdxContent source={compiledMdx} />;
}
\`\`\`

\`\`\`typescript:app/client/mdx-content.tsx
"use client";

import { MDXClient, type SerializeResult } from "next-mdx-remote-client/csr";
import * as MDXComponents from "@/components/mdx-components";

export function MdxContent({ source }: { source: SerializeResult }) {
  return (
    <MDXClient
      compiledSource={source.compiledSource}
      components={MDXComponents}
    />
  );
}
\`\`\`

**Key points:**
- Server component uses \`serialize()\` to compile MDX
- Client component uses \`MDXClient\` for SSR + hydration
- Full React interactivity available (hooks, browser APIs)
- Slightly larger bundle due to client-side MDX runtime

## Interactive Component

<Counter initialCount={5} />

## Performance Comparison Table

<DataTable
  columns={["Metric", "Server-Side (MDXRemote)", "Client-Side (MDXClient)"]}
  data={[
    { Metric: "Page Size", "Server-Side (MDXRemote)": "1.82 kB", "Client-Side (MDXClient)": "4.98 kB" },
    { Metric: "First Load JS", "Server-Side (MDXRemote)": "113 kB", "Client-Side (MDXClient)": "116 kB" },
    { Metric: "Shared JS", "Server-Side (MDXRemote)": "102 kB", "Client-Side (MDXClient)": "102 kB" },
    { Metric: "Rendering", "Server-Side (MDXRemote)": "100% Server", "Client-Side (MDXClient)": "SSR + Hydration" },
    { Metric: "Works without JS", "Server-Side (MDXRemote)": "Yes", "Client-Side (MDXClient)": "Yes" },
    { Metric: "Interactivity", "Server-Side (MDXRemote)": "Component-based", "Client-Side (MDXClient)": "Full" }
  ]}
/>

## Key Insights

<EnhancedCard title="Server-Side Rendering (MDXRemote)" badge="RSC">
- **Smallest bundle size** - Only 1.82 kB for the page (vs 4.98 kB client-side)
- **Lower First Load JS** - 113 kB total (vs 116 kB client-side)
- **Minimal client-side JavaScript** for rendering (only interactive components)
- **Instant page loads** with no hydration delay
- Perfect for static, presentational content
</EnhancedCard>

<EnhancedCard title="Client-Side Rendering (MDXClient)" badge="SSR + Hydration">
- **Larger page bundle** - 4.98 kB due to client-side MDX runtime
- **Slightly higher First Load JS** - 116 kB total
- **SSR + Hydration** - Works without JS, enhanced with JS
- **Full interactivity** - Can use React hooks and browser APIs
- Perfect for interactive, dynamic content
</EnhancedCard>

<Callout type="success" title="Performance Analysis">
Both approaches achieve excellent performance! The server-side route is ~63% smaller (1.82 kB vs 4.98 kB page size) and has a slightly lower First Load JS (113 kB vs 116 kB). The difference comes from the client-side MDX runtime needed for hydration. Choose based on your interactivity needs - if you need full React hooks and browser APIs, the small bundle increase is worth it.
</Callout>

## Conclusion

The comparison shows that **server-side syntax highlighting** is the key to great performance in both approaches. By pre-highlighting code blocks on the server, we avoid shipping large syntax highlighting libraries to the client.

<Callout type="warning" title="Important Note">
Without server-side syntax highlighting, the client-side approach would be ~50 KB larger due to shipping Shiki to the browser!
</Callout>
`;

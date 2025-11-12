export const demoMDXString = `# MDX Performance Comparison

This document demonstrates the performance differences between **server-side** and **client-side** MDX rendering approaches in Next.js 15.

<Callout type="info" title="What is MDX?">
MDX is a format that lets you seamlessly write JSX in your Markdown documents. You can import components, such as interactive charts or alerts, and embed them within your content.
</Callout>

## Table of Contents

- <a href="#code-examples" className="text-blue-600 hover:underline">Code Examples</a>
- <a href="#bundle-size-demonstration" className="text-blue-600 hover:underline">Bundle Size Demonstration</a>
- <a href="#interactive-component" className="text-blue-600 hover:underline">Interactive Component</a>
- <a href="#performance-comparison-table" className="text-blue-600 hover:underline">Performance Comparison Table</a>
- <a href="#key-insights" className="text-blue-600 hover:underline">Key Insights</a>
- <a href="#conclusion" className="text-blue-600 hover:underline">Conclusion</a>

<h2 id="code-examples">Code Examples</h2>

<Tabs defaultValue="server" className="w-full">
  <TabsList>
    <TabsTrigger value="server">Server-Side (MDXRemote)</TabsTrigger>
    <TabsTrigger value="client">Client-Side (MDXClient)</TabsTrigger>
  </TabsList>
  <TabsContent value="server">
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

<p>- Uses \`MDXRemote\` from \`next-mdx-remote-client/rsc\` (React Server Component)</p>
<p>- \`prepareMdx()\` pre-highlights code blocks with Shiki on the server</p>
<p>- No client-side JavaScript needed for MDX rendering</p>
<p>- Only interactive components (like Counter) require client JS</p>
  </TabsContent>
  <TabsContent value="client">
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

<p>- Server component uses \`serialize()\` to compile MDX</p>
<p>- Client component uses \`MDXClient\` for SSR + hydration</p>
<p>- Client components supported (both approaches support React hooks and browser APIs)</p>
<p>- Slightly larger bundle due to client-side MDX runtime</p>
  </TabsContent>
</Tabs>

<h2 id="bundle-size-demonstration">Bundle Size Demonstration</h2>

<Callout type="info" title="RSC Bundle Advantage">
The component below is a **large component** with many dependencies (icons, tables, cards). This demonstrates a key benefit of server-side rendering:
- **Server-side (MDXRemote)**: Component is NOT in the client bundle - it's rendered on the server, so zero client JavaScript
- **Client-side (MDXClient)**: Component IS in the client bundle - needed for hydration, adding to bundle size

Check the bundle analyzer to see the difference! The server route excludes this component from the client bundle entirely.
</Callout>

<HeavyComponent />

<h2 id="interactive-component">Interactive Component</h2>

<Counter initialCount={5} />

<h2 id="performance-comparison-table">Performance Comparison Table</h2>

<DataTable
  columns={["Metric", "Server-Side (MDXRemote)", "Client-Side (MDXClient)"]}
  data={[
    { Metric: "Page Size", "Server-Side (MDXRemote)": "1.82 kB", "Client-Side (MDXClient)": "23.8 kB" },
    { Metric: "First Load JS", "Server-Side (MDXRemote)": "121 kB", "Client-Side (MDXClient)": "143 kB" },
    { Metric: "Shared JS", "Server-Side (MDXRemote)": "102 kB", "Client-Side (MDXClient)": "102 kB" },
    { Metric: "Rendering", "Server-Side (MDXRemote)": "100% Server", "Client-Side (MDXClient)": "SSR + Hydration" },
    { Metric: "Works without JS", "Server-Side (MDXRemote)": "Yes", "Client-Side (MDXClient)": "Yes" },
    { Metric: "Interactivity", "Server-Side (MDXRemote)": "Component-based", "Client-Side (MDXClient)": "Full" }
  ]}
/>

<h2 id="key-insights">Key Insights</h2>

<EnhancedCard title="Server-Side Rendering (MDXRemote)" badge="RSC">
- **Smallest bundle size** - Only 1.82 kB for the page (vs 23.8 kB client-side)
- **Lower First Load JS** - 121 kB total (vs 143 kB client-side)
- **Minimal client-side JavaScript** for rendering (only interactive components)
- **Large components excluded** - HeavyComponent and its dependencies NOT in client bundle
- **Instant page loads** with no hydration delay
- Perfect for static, presentational content
</EnhancedCard>

<EnhancedCard title="Client-Side Rendering (MDXClient)" badge="SSR + Hydration">
- **Much larger page bundle** - 23.8 kB due to client-side MDX runtime + HeavyComponent (22.0 kB overhead)
- **Higher First Load JS** - 143 kB total (22 kB more than server-side)
- **All components included** - HeavyComponent and dependencies ARE in client bundle for hydration
- **SSR + Hydration** - Works without JS, enhanced with JS
- **Client-side hydration** - MDX content and components hydrated on client
- Perfect for interactive, dynamic content
</EnhancedCard>

<Callout type="success" title="Performance Analysis">
The bundle size difference is now **13.1x larger** for the client-side route (1.82 kB vs 23.8 kB page size)! This dramatically demonstrates a key benefit of server-side rendering: **large components like HeavyComponent are excluded from the client bundle** when using MDXRemote. The client-side route includes:
- **next-mdx-remote-client/csr** - MDX client-side runtime
- **@mdx-js/react** - MDX React integration
- **HeavyComponent** - Large component with 178 icons, 173 countries JSON dataset, and complex logic

**Exact size breakdown:**
- Page size overhead: **22.0 kB** (23.8 kB - 1.82 kB)
- First Load JS overhead: **22 kB** (143 kB - 121 kB)

The server-side route renders HeavyComponent on the server, so it's **zero bytes** in the client bundle. The 22 kB difference in First Load JS (143 kB vs 121 kB) shows the real-world impact of including large components in the client bundle. Choose based on your rendering needs - if you need client-side MDX hydration, the bundle increase is worth it.
</Callout>




<h2 id="conclusion">Conclusion</h2>

### Direct Comparison

<DataTable
  columns={["Aspect", "Server-Side (MDXRemote)", "Client-Side (MDXClient)"]}
  data={[
    { Aspect: "Client Bundle", "Server-Side (MDXRemote)": "1.82 kB", "Client-Side (MDXClient)": "23.8 kB (22.0 kB overhead)" },
    { Aspect: "First Load JS", "Server-Side (MDXRemote)": "121 kB", "Client-Side (MDXClient)": "143 kB (22 kB overhead)" },
    { Aspect: "RSC Payload", "Server-Side (MDXRemote)": "Larger (~2.5 kB)", "Client-Side (MDXClient)": "Smaller (~1.8 kB)" },
    { Aspect: "Large Components", "Server-Side (MDXRemote)": "Excluded from bundle", "Client-Side (MDXClient)": "Included in bundle" },
    { Aspect: "Interactivity", "Server-Side (MDXRemote)": "Client components supported", "Client-Side (MDXClient)": "Client components supported" },
    { Aspect: "Hydration", "Server-Side (MDXRemote)": "Component-based only", "Client-Side (MDXClient)": "Full MDX + components" }
  ]}
/>

### Tradeoffs

<div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
  <Card>
    <CardHeader>
      <CardTitle>Server-Side (MDXRemote)</CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">
      <div>
        <div className="flex items-start gap-2">
          <span className="text-green-600 font-semibold">✅</span>
          <div>
            <strong>Smaller client bundle</strong>
            <p className="text-sm text-muted-foreground mt-1">Large components rendered on server, zero bytes in client bundle</p>
          </div>
        </div>
      </div>
      <div>
        <div className="flex items-start gap-2">
          <span className="text-red-600 font-semibold">❌</span>
          <div>
            <strong>Larger RSC payload</strong>
            <p className="text-sm text-muted-foreground mt-1">Full component tree and data sent in RSC payload (~2.5 kB vs ~1.8 kB)</p>
          </div>
        </div>
      </div>
      <div>
        <div className="flex items-start gap-2">
          <span className="text-green-600 font-semibold">✅</span>
          <div>
            <strong>Minimal hydration</strong>
            <p className="text-sm text-muted-foreground mt-1">Only client components need hydration, MDX content is pre-rendered</p>
          </div>
        </div>
      </div>
      <div>
        <div className="flex items-start gap-2">
          <span className="text-yellow-600 font-semibold">⚠️</span>
          <div>
            <strong>MDX compiled server-side</strong>
            <p className="text-sm text-muted-foreground mt-1">MDX is pre-compiled on the server; client components with hooks can still be used within MDX</p>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <CardTitle>Client-Side (MDXClient)</CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">
      <div>
        <div className="flex items-start gap-2">
          <span className="text-red-600 font-semibold">❌</span>
          <div>
            <strong>Larger client bundle</strong>
            <p className="text-sm text-muted-foreground mt-1">MDX runtime + all components included (22.0 kB overhead)</p>
          </div>
        </div>
      </div>
      <div>
        <div className="flex items-start gap-2">
          <span className="text-green-600 font-semibold">✅</span>
          <div>
            <strong>Smaller RSC payload</strong>
            <p className="text-sm text-muted-foreground mt-1">Serialized MDX format is more compact (~1.8 kB vs ~2.5 kB)</p>
          </div>
        </div>
      </div>
      <div>
        <div className="flex items-start gap-2">
          <span className="text-red-600 font-semibold">❌</span>
          <div>
            <strong>Full hydration required</strong>
            <p className="text-sm text-muted-foreground mt-1">Both MDX content and components need hydration, slight delay on initial load</p>
          </div>
        </div>
      </div>
      <div>
        <div className="flex items-start gap-2">
          <span className="text-green-600 font-semibold">✅</span>
          <div>
            <strong>Client-side MDX hydration</strong>
            <p className="text-sm text-muted-foreground mt-1">MDX content and components hydrated on client for dynamic behavior</p>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</div>

### When to Use Each

**Use MDXRemote** for static content where bundle size matters most. The larger RSC payload is acceptable since it's pre-rendered HTML that loads instantly.

**Use MDXClient** for dynamic content that needs client-side MDX processing. This includes:
- Content fetched from APIs at runtime
- User-generated MDX that needs parsing and syntax highlighting
- Dynamic MDX that changes based on user interactions
- Content that requires client-side compilation or transformation

The smaller RSC payload helps, but you pay the cost in client bundle size for the MDX runtime and component code.

**Both approaches benefit from server-side syntax highlighting** - without it, the client-side approach would be significantly larger due to shipping Shiki to the browser.`;

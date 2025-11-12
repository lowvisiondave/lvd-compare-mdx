import { MdxContent } from "@/app/client/mdx-content";
import { ErrorBoundary } from "@/components/error-boundary";
import { PerformanceMonitor } from "@/components/performance-monitor";
import { demoMDXString } from "@/lib/demo-mdx";
import { prepareMdx } from "@/lib/prepare-mdx";
import { serialize } from "next-mdx-remote-client/serialize";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client-Side Rendering (MDXClient) | MDX Comparison",
  description: "Client-side MDX rendering using MDXClient with SSR and hydration",
};

export default async function ClientPage() {
  // In production, you would fetch MDX content from a CMS, API, or file system
  // For this demo, we use a local MDX string
  const mdxSource = demoMDXString;

  // Prepare MDX with syntax highlighting (shared with server route)
  const { source } = await prepareMdx(mdxSource);

  // Compile MDX on the server
  const compiledMdx = await serialize({ source });

  return (
    <main className="min-h-screen">
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-12 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Client-Side Rendering (MDXClient)</h1>
          <p className="text-xl text-purple-100">
            This page demonstrates client-side MDX rendering using{" "}
            <code className="bg-purple-700 px-2 py-1 rounded">MDXClient</code>. Raw MDX content
            is pre-processed with server-side syntax highlighting, then compiled with{" "}
            <code className="bg-purple-700 px-2 py-1 rounded">serialize()</code>. The client
            component renders on both server (SSR) and client (hydration).
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm">
            <span className="bg-green-500 rounded-full w-3 h-3" />
            <span>MDXClient • Server Highlighting • SSR + Hydration</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md p-8 prose prose-lg max-w-none">
          <ErrorBoundary>
            <PerformanceMonitor route="client">
              <MdxContent source={compiledMdx} />
            </PerformanceMonitor>
          </ErrorBoundary>
        </div>
      </div>

      <footer className="bg-gray-800 text-white py-6 px-4 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-400 text-sm">Client-side rendering with SSR + hydration</p>
        </div>
      </footer>
    </main>
  );
}

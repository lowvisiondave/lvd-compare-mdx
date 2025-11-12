import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            MDX Rendering Comparison
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Compare server-side and client-side MDX rendering approaches in Next.js 15
          </p>
          <p className="text-sm text-gray-500">
            See the performance differences: bundle sizes, First Load JS, and rendering strategies
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-blue-200">
            <h2 className="text-2xl font-semibold mb-3 text-blue-600">Server-Side (MDXRemote)</h2>
            <ul className="space-y-2 text-sm text-gray-700 mb-4">
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span><strong>1.82 kB</strong> page size</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span><strong>121 kB</strong> First Load JS</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>Large components excluded from bundle</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>100% server rendering</span>
              </li>
            </ul>
            <Link
              href="/server"
              className="block w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-center font-medium"
            >
              View Server Route →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-purple-200">
            <h2 className="text-2xl font-semibold mb-3 text-purple-600">Client-Side (MDXClient)</h2>
            <ul className="space-y-2 text-sm text-gray-700 mb-4">
              <li className="flex items-center gap-2">
                <span className="text-purple-600">•</span>
                <span><strong>23.8 kB</strong> page size</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-purple-600">•</span>
                <span><strong>143 kB</strong> First Load JS</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>Full React hooks & browser APIs</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>SSR + Hydration</span>
              </li>
            </ul>
            <Link
              href="/client"
              className="block w-full px-6 py-3 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors text-center font-medium"
            >
              View Client Route →
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <p className="text-sm text-gray-600">
            <strong>13.1x bundle size difference</strong> •{" "}
            <code className="bg-gray-100 px-2 py-1 rounded text-xs">pnpm build:analyze</code> for bundle analysis
          </p>
        </div>
      </div>
    </main>
  );
}

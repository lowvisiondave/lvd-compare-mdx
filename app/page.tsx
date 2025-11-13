import Link from "next/link";

export default function Home() {
  return (
    <main className="h-[calc(100vh-4rem)] overflow-hidden flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-2 w-full">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold mb-1 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            MDX Rendering Comparison
          </h1>
          <p className="text-base text-gray-600 mb-0.5">
            Compare server-side and client-side MDX rendering approaches in Next.js 15
          </p>
          <p className="text-xs text-gray-500">
            Compare performance: bundle sizes, hydration overhead, RSC payloads, and rendering strategies
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <div className="bg-white rounded-lg shadow-lg p-4 border-2 border-blue-200 flex flex-col">
            <h2 className="text-xl font-semibold mb-2 text-blue-600">Server-Side (MDXRemote)</h2>
            <ul className="space-y-1.5 text-sm text-gray-700 mb-3 flex-grow pl-4">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>
                  <strong>2.76 kB</strong> page size
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>
                  <strong>122 kB</strong> First Load JS
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Server Components (RSC)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Only interactive components in bundle</span>
              </li>
            </ul>
            <Link
              href="/server"
              className="block w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-center font-medium text-sm"
            >
              View Server Route →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-4 border-2 border-purple-200 flex flex-col">
            <h2 className="text-xl font-semibold mb-2 text-purple-600">Client-Side (MDXClient)</h2>
            <ul className="space-y-1.5 text-sm text-gray-700 mb-3 flex-grow pl-4">
              <li className="flex items-start gap-3">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>
                  <strong>11.5 kB</strong> page size
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>
                  <strong>131 kB</strong> First Load JS
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>SSR + Hydration</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>All components included in bundle</span>
              </li>
            </ul>
            <Link
              href="/client"
              className="block w-full px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors text-center font-medium text-sm"
            >
              View Client Route →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

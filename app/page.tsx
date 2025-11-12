import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">MDX Rendering Comparison</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Compare server-side and client-side MDX rendering approaches
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/server"
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Server (MDXRemote)
          </Link>
          <Link
            href="/client"
            className="px-6 py-3 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
          >
            Client (MDXClient)
          </Link>
        </div>
      </div>
    </main>
  );
}

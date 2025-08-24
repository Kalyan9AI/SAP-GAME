import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center space-y-6">
        <h1 className="text-3xl sm:text-5xl font-bold">SAP Game</h1>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300">
          Learn what SAP is by mapping everyday situations to SAP modules and
          concepts. Short, fun, and practical.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/game"
            className="inline-flex items-center justify-center rounded-md bg-black text-white px-6 py-3 text-base font-medium hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            Play the Game
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-600 px-6 py-3 text-base font-medium hover:bg-gray-50 dark:hover:bg-gray-900"
          >
            What is SAP?
          </Link>
        </div>
      </div>
    </main>
  );
}

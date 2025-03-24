"use client"

import Link from "next/link";

const Error = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 p-6" translate="yes">
      <h1 className="text-6xl font-bold text-sakura-600 animate-bounce">404</h1>
      <h2 className="text-3xl md:text-4xl font-semibold mt-4">Oops! Something went wrong.</h2>
      <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
        {"The page you are looking for does not exist."}
      </p>

      <Link href={"/"} className="mt-6 bg-sakura-600 hover:bg-sakura-700 text-white px-6 py-3 rounded-lg">
        Retry again
      </Link>
    </div>
  )
}

export default Error;
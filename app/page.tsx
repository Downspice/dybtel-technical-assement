"use client";

import Link from "next/link";

export default function Home() {
  const routes = [
    { name: "Login", path: "/login" },

    { name: "Dashboard", path: "/dashboard" },
    { name: "History", path: "/history" },
    { name: "Top Up", path: "/top-up" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-6">
      <h1 className="text-3xl font-bold text-green-700 mb-10">
        Welcome to the Portal
      </h1>

      <div className="grid grid-cols-1 gap-6 w-full max-w-md">
        {routes.map((route) => (
          <Link
            key={route.path}
            href={route.path}
            className="group flex items-center justify-center py-4 px-6 rounded-xl border border-green-600 text-green-700 font-semibold text-lg hover:bg-green-600 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
          >
            {route.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

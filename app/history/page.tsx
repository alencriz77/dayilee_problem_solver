"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function HistoryPage() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/history")
      .then((res) => res.json())
      .then((data) => {
        setHistory(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-500">Loading history…</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black p-6">
      <div className="max-w-xl mx-auto">

        <Link href="/" className="text-gray-400 text-sm">
          ← Back to today
        </Link>

        <h1 className="text-2xl font-bold text-white mt-4 mb-6">
          Problem History
        </h1>

        {history.length === 0 && (
          <p className="text-gray-500">
            No past problems yet.
          </p>
        )}

        <ul className="space-y-3">
          {history.map((item) => (
            <li
              key={item.id}
              className="bg-zinc-900 border border-zinc-800 rounded-lg p-4"
            >
              <p className="text-sm text-gray-400">
                {item.publish_date}
              </p>

              <p className="text-white font-medium">
                {item.title}
              </p>

              {item.submissions?.length > 0 && (
                <p className="text-sm mt-1 text-green-400">
                  Attempted ✅
                </p>
              )}
            </li>
          ))}
        </ul>

      </div>
    </main>
  );
}

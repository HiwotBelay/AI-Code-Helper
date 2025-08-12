"use client";

import useSWR from "swr";
import ReactMarkdown from "react-markdown";

type HistoryItem = {
  _id: string;
  prompt: string;
  response: string;
  createdAt: string;
};

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function HistoryPage() {
  const { data, error, isLoading } = useSWR<{ items: HistoryItem[] }>("/api/history", fetcher);

  return (
    <div className="max-w-4xl mx-auto mt-8 p-4">
      <h1 className="text-2xl font-semibold mb-4">History</h1>
      {isLoading && <p>Loading...</p>}
      {error && <p className="text-red-600">Failed to load history</p>}
      <div className="space-y-4">
        {data?.items?.map((item) => (
          <div key={item._id} className="border rounded p-4">
            <p className="text-sm text-gray-500">{new Date(item.createdAt).toLocaleString()}</p>
            <p className="font-medium mt-2">Prompt</p>
            <pre className="whitespace-pre-wrap text-sm bg-gray-50 dark:bg-gray-900 p-2 rounded">{item.prompt}</pre>
            <p className="font-medium mt-2">Response</p>
            <div className="prose max-w-none">
              <ReactMarkdown>{item.response}</ReactMarkdown>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
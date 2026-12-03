"use client";

import { useState } from "react";
import { stations, buildGraph } from "../lib/graph";
import { dijkstra } from "../lib/dijkstra";
import { routeTotals, estimateFare } from "../lib/fare";

const graph = buildGraph();
const nameOf = Object.fromEntries(stations.map((s) => [s.id, s.name]));


export default function Home() {
  const [from, setFrom] = useState("shinjuku");
  const [to, setTo] = useState("tokyo");
  const [mode, setMode] = useState("min");

  function swap() {
    setFrom(to);
    setTo(from);
  }

  // const result = from === to ? null : dijkstra(graph, from, to, "min");
  const result = from === to ? null : dijkstra(graph, from, to, mode);
  const totals = result ? routeTotals(graph, result.path) : null;

  return (
    <main className="max-w-xl mx-auto mt-4 p-6 bg-green-500 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">Tokyo Route Planner</h1>

      <div className="flex gap-2 items-center">
        <select
          className="border rounded p-2 flex-1 bg-white text-black placeholder-gray-500"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        >
          {stations.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.ja})
            </option>
          ))}
        </select>

        <button onClick={swap} className="border rounded p-2 bg-white text-black">
          ⇅
        </button>

        <select
          className="border rounded p-2 flex-1 bg-white text-black placeholder-gray-500"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        >
          {stations.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.ja})
            </option>
          ))}
        </select>
      </div>
      <div className="mt-4 flex gap-2">
  <button
    onClick={() => setMode("min")}
    className={`border rounded px-3 py-1 ${mode === "min" ? "bg-green-700 text-white" : ""}`}
  >
    Fastest
  </button>
  <button
    onClick={() => setMode("km")}
    className={`border rounded px-3 py-1 ${mode === "km" ? "bg-green-700 text-white" : ""}`}
  >
    Shortest
  </button>
</div>

      {result && totals ? (
        <div className="mt-6 border rounded p-4">
          <div className="flex justify-between text-lg font-semibold">
            <span>{totals.min} min</span>
            <span>{result.path.length - 1} stops</span>
            <span>¥{estimateFare(totals.km)}</span>
          </div>
                <p className="text-sm opacity-70">
                  {totals.km} km · estimated fare, demo data
                </p>
          <ol className="mt-4 border-l-2 pl-4 space-y-2">
            {result.path.map((id) => (
              <li key={id}>{nameOf[id]}</li>
            ))}
          </ol>
        </div>
      ) : (
            <p className="mt-6">Pick two different stations.</p>
    )}

    </main>
  );
}
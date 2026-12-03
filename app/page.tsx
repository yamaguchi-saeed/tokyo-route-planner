"use client";

import { useState } from "react";
import { stations, buildGraph } from "../lib/graph";
import { dijkstra } from "../lib/dijkstra";
import { routeTotals, estimateFare, lineAt, stretches } from "../lib/fare";

const graph = buildGraph();
// const lineColor = { Chuo: "#f97316", Yamanote: "#84cc16" };
function colorFor(line: string) {
  if (line === "Chuo") return "#f97316";
  if (line === "Yamanote") return "#84cc16";
  return "#9ca3af"; // grey fallback for any unknown line
}
// const nameOf = Object.fromEntries(stations.map((s) => [s.id, s.name]));
const text = {
  en: {
    title: "Tokyo Route Planner",
    fastest: "Fastest",
    shortest: "Shortest",
    min: "min",
    stops: "stops",
    note: "estimated fare, demo data",
    pick: "Pick two different stations.",
    change: "Change at",
  },
  ja: {
    title: "東京ルートプランナー",
    fastest: "最速",
    shortest: "最短",
    min: "分",
    stops: "駅",
    note: "概算運賃(デモデータ)",
    pick: "異なる2つの駅を選んでください。",
    change: "乗り換え:",
  },

};

export default function Home() {
  const [from, setFrom] = useState("shinjuku");
  const [to, setTo] = useState("tokyo");
  const [mode, setMode] = useState("min");
  const [lang, setLang] = useState("en");
  const [query, setQuery] = useState("");

  const t = lang === "ja" ? text.ja : text.en;

  const nameOf = Object.fromEntries(
    stations.map((s) => [s.id, lang === "ja" ? s.ja : s.name])
  );
  
  function optionsFor(selectedId: string) {
    const q = query.trim().toLowerCase();
      return stations.filter(
        (s) =>
          s.id === selectedId ||
          s.name.toLowerCase().includes(q) ||
          s.ja.includes(q)
      );
    }

  function swap() {
    setFrom(to);
    setTo(from);
  }

  // const result = from === to ? null : dijkstra(graph, from, to, "min");
  const result = from === to ? null : dijkstra(graph, from, to, mode);
  const totals = result ? routeTotals(graph, result.path) : null;
  const lines = result ? lineAt(graph, result.path) : null;
  const rides = result ? stretches(graph, result.path) : null;  

  return (
    <main className="max-w-xl mx-auto mt-4 p-6 bg-green-500 rounded-lg shadow-md">

      
      {/* <h1 className="text-2xl font-bold mb-6">Tokyo Route Planner</h1> */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">{t.title}</h1>
        <button
          onClick={() => setLang(lang === "en" ? "ja" : "en")}
          className="border rounded px-3 py-1"
        >
          {lang === "en" ? "日本語" : "English"}
        </button>
      </div>


      <input
          className="border rounded p-2 w-full mb-3 text-black"
          placeholder={lang === "ja" ? "駅を検索…" : "Filter stations…"}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      <div className="flex gap-2 items-center">
        <select
          className="border rounded p-2 flex-1 bg-white text-black placeholder-gray-500"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        >
          {/* {stations.map((s) => ( */}
          {optionsFor(from).map((s) => (
            <option key={s.id} value={s.id}>
              {/* {s.name} ({s.ja}) */}
              {nameOf[s.id]}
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
          {/* {stations.map((s) => ( */}
          {optionsFor(to).map((s) => (
            <option key={s.id} value={s.id}>
              {/* {s.name} ({s.ja}) */}
              {nameOf[s.id]}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 flex gap-2">
        <button
                onClick={() => setMode("min")}
                className={`border rounded px-3 py-1 ${mode === "min" ? "bg-green-700 text-white" : ""}`}
        >
                {/* Fastest */}
                {t.fastest}
        </button>

        <button
                onClick={() => setMode("km")}
                className={`border rounded px-3 py-1 ${mode === "km" ? "bg-green-700 text-white" : ""}`}
        >
                {/* Shortest */}
                {t.shortest}
        </button>
      </div>


            {result && totals && lines && rides ?  (
              <div className="mt-6 border rounded p-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>{totals.min} {t.min}</span>
                  <span>{result.path.length - 1} {t.stops}</span>
                  <span>{estimateFare(totals.km)}</span>
                </div>

                <p className="text-sm opacity-70">
                  {/* {totals.km} km · estimated fare, demo data */}
                  {totals.km} km · {t.note}
                </p>

                {/* <ol className="mt-4 border-l-2 pl-4 space-y-2">
                  {result.path.map((id) => (
                    <li key={id}>{nameOf[id]}</li>
                  ))}
                </ol> */}

                <div className="mt-4 space-y-1">
                  {rides.map((r, i) => (
                    <div key={i}>
                      <p className="flex items-center gap-2 font-medium">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: colorFor(r.line) }}
                        />
                        {r.line}: {nameOf[r.from]} → {nameOf[r.to]} ({r.hops} {t.stops})
                      </p>
                      {i < rides.length - 1 && (
                        <p className="text-sm opacity-70 ml-5">
                          {t.change} {nameOf[r.to]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>


                <ol className="mt-4 space-y-2">
                  {result.path.map((id, i) => (
                    <li key={id} className="flex items-center gap-3">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: colorFor(lines[i]) }}
                      />
                      {nameOf[id]}
                      <span className="text-xs opacity-60">{lines[i]}</span>
                    </li>
                  ))}
                </ol>

              </div>
              ) : (
              <p className="mt-6">{t.pick}</p>
              )
            }

    </main>
  );
}
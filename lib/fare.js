// adds up km and minutes along a path
function routeTotals(graph, path) {
  let km = 0;
  let min = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const edge = graph[path[i]].find((e) => e.to === path[i + 1]);
    km += edge.km;
    min += edge.min;
  }
  return { km: Math.round(km * 10) / 10, min };
}

// demo formula: ¥150 for the first 3 km, then ¥10 per extra km
function estimateFare(km) {
  const extraKm = Math.max(0, Math.ceil(km) - 3);
  return 150 + extraKm * 10;
}

// which line is used to arrive at each station on the path
function lineAt(graph, path) {
  return path.map((id, i) => {
    const a = i === 0 ? path[0] : path[i - 1];
    const b = i === 0 ? path[1] : id;
    return graph[a].find((e) => e.to === b).line;
  });
}

// group the path into stretches: consecutive hops on the same line
function stretches(graph, path) {
  const result = [];
  for (let i = 0; i < path.length - 1; i++) {
    const line = graph[path[i]].find((e) => e.to === path[i + 1]).line;
    const last = result[result.length - 1];

    if (last && last.line === line) {
      // same line as the previous hop: extend the current stretch
      last.to = path[i + 1];
      last.hops += 1;
    } else {
      // line changed (or first hop): start a new stretch
      result.push({ line, from: path[i], to: path[i + 1], hops: 1 });
    }
  }
  return result;
}

module.exports = { routeTotals, estimateFare, lineAt, stretches };
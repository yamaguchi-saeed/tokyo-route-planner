function dijkstra(graph, start, end, weight = "min") {
  const dist = {}; //distance from start to each station
  const prev = {}; //previous station in optimal path from source
  const visited = new Set(); // all stations we've visited

  // step 1: everything is unknown (Infinite possibilities) except the start
  for (const id in graph) dist[id] = Infinity;
  dist[start] = 0;

  while (true) {
    // step 2: find the unvisited station with the lowest cost
    let current = null;
    for (const id in dist) {
      if (!visited.has(id) && (current === null || dist[id] < dist[current])) {
        current = id;
      }
    }

    // stop if nothing is reachable, or we've arrived
    if (current === null || dist[current] === Infinity) break;
    if (current === end) break;

    visited.add(current);

    // step 3: check each neighbor
    for (const edge of graph[current]) {
      const newDist = dist[current] + edge[weight];
      if (newDist < dist[edge.to]) {
        dist[edge.to] = newDist;
        prev[edge.to] = current;
      }
    }
  }

  if (dist[end] === Infinity) return null; // no route

  // step 5: walk backwards from the end to build the path
  const path = [];
  for (let at = end; at !== undefined; at = prev[at]) {
    path.unshift(at);
  }

  return { path, total: dist[end] };
}

module.exports = { dijkstra };
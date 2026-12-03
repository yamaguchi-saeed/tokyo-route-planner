const data = require("../data/stations.json");

function buildGraph() {
  const graph = {};

  // put every station in an empty list of neighbors
  for (const station of data.stations) {
    graph[station.id] = [];
  }

  // add each edge in BOTH directions
  for (const edge of data.edges) {
    graph[edge.from].push({ to: edge.to, km: edge.km, min: edge.min, line: edge.line });
    graph[edge.to].push({ to: edge.from, km: edge.km, min: edge.min, line: edge.line });
  }

  return graph;
}

module.exports = { buildGraph, stations: data.stations };
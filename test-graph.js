const { buildGraph } = require("./lib/graph");
const { dijkstra } = require("./lib/dijkstra");

const graph = buildGraph();

console.log(dijkstra(graph, "shinjuku", "tokyo"));
console.log(dijkstra(graph, "shibuya", "tokyo"));
console.log(dijkstra(graph, "hachioji", "tokyo"));
# Tokyo Route Planner

A route and fare estimator for Tokyo train lines. Pick two stations and get the fastest or shortest route, number of stops, travel time, and an estimated fare.

**Live demo:** https://tokyo-route-planner.vercel.app/

![Screenshot](public/tokyo-route-planner-pic1.PNG)

## Features
- Route search between 18 stations on the Chuo and Yamanote lines
- Fastest or shortest route toggle
- Estimated fare based on distance
- Swap button, and a clean layout that works on mobile

## How it works
- Stations and connections are stored in `data/stations.json` as a graph
- `lib/graph.js` builds a two-way graph from that data
- `lib/dijkstra.js` implements **Dijkstra's shortest-path algorithm**, minimizing either minutes or km
- `lib/fare.js` totals the distance along the route and applies a demo fare formula

## Tech stack
Next.js, React, Tailwind CSS, JavaScript

## Limitations
This uses **demo data**. Distances, times, and fares are approximate and not for real travel planning. It is not affiliated with any railway company.

## Roadmap
- Timetables and live train status (ODPT API)
- Map station picker
- Japanese / English toggle
- More lines and real fare rules
# Dijkstra's Shortest Path Algorithm

A TypeScript implementation of Dijkstra's Shortest Path Algorithm using a custom Min Heap data structure.

## Concepts Used

- Graph (Adjacency List)
- Dijkstra's Shortest Path Algorithm
- Min Heap
- Priority Queue
- TypeScript

## Implementation

- `main.ts` – Graph representation and shortest path calculation.
- `heap.ts` – Custom Min Heap implementation.

## How It Works

The algorithm calculates the shortest distance from a given source node to all other reachable nodes in a weighted, undirected graph.

It uses a Min Heap to efficiently retrieve the node with the smallest current distance.

## Run

```bash
npx tsx main.ts
```

## Example

Source node: KOZHIKODE

The program calculates the shortest distances to all other connected cities.
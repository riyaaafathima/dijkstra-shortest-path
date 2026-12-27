import Heap from "./heap";


interface IRoadRepo {
  routeGraph: Record<string, Record<string, number>>;
  addRoute(road1: string, road2: string, distance: number): void;
  dijkstraShortestPath(source: string): Record<string, number>;
}
class RoadRepository implements IRoadRepo {
  routeGraph: Record<string, Record<string, number>>;
  constructor() {
    this.routeGraph = {};
  }

  addRoute(road1: string, road2: string, distance: number): void {
    if (!this.routeGraph[road1]) {
      this.routeGraph[road1] = {};
    }
    this.routeGraph[road1][road2] = distance;
    if (!this.routeGraph[road2]) {
      this.routeGraph[road2] = {};
    }
    this.routeGraph[road2][road1] = distance;
  }
  dijkstraShortestPath(source: string):Record<string, number> {
    let dist: Record<string, number> = {};
    for (let road in this.routeGraph) {
      dist[road] = Infinity;
    }
    dist[source]=0
    
    const minHeap:Heap = new Heap();

    minHeap.heappush([source,0])
    while(minHeap.getLength()){

     const [road, distance] = minHeap.heappop() ?? ["", Infinity];

     for(let rd in this.routeGraph[road]){
         if(dist[rd]>dist[road]+this.routeGraph[road][rd]){
            dist[rd]=dist[road]+this.routeGraph[road][rd]
            minHeap.heappush([rd,dist[road]+this.routeGraph[road][rd]])
         }
     }

    }
return dist

  }
}

const road = new RoadRepository();
road.addRoute("KOZHIKODE", "KANNUR", 10);
road.addRoute("MALAPPURAM", "KOCHI", 8);
road.addRoute("MALAPPURAM", "PALAKADU", 6);
road.addRoute("KANNUR", "PALAKADU", 5);
road.addRoute("KOZHIKODE", "MALAPPURAM", 7);
road.addRoute("KOCHI", "KANNUR", 9);
road.addRoute("PALAKADU", "KOCHI", 4);

// console.log(road.routeGraph);

console.log(road.dijkstraShortestPath("KOZHIKODE"));

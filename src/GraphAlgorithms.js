// Algorithm implementations
import PriorityQueue from './PriorityQueue';  

class GraphAlgorithms {
  static sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  static async bfs(graph, startNodeId, onUpdate) {  
    const visited = new Set(); 
    const q = [startNodeId]; 
    let lvl = 0; 
    const nodeLevels = new Map(); 

    while (q.length > 0) {
      const lvlSize = q.length; 
      for(let i = 0; i < lvlSize; i++){
        const nodeId = q.shift(); 

        if (visited.has(nodeId)) {
          continue; 
        }

        visited.add(nodeId); 
        nodeLevels.set(nodeId, lvl); 

        onUpdate({
          visitedNodes: new Set(visited), 
          currentNode: nodeId, 
          nodeLevels: new Map(nodeLevels)
        });

        await this.sleep(800);

        const neighbors = graph.getNeighbors(nodeId); 

        neighbors.forEach(neighbor => {
          if(!visited.has(neighbor.id) && !q.includes(neighbor.id)){
            q.push(neighbor.id); 
          }
        });

      }
      lvl += 1; 
    }

    onUpdate({ 
      currentNode: null,
      nodeLevels: new Map(nodeLevels)
    });
  }

  static async dfs(graph, startNodeId, onUpdate) {
    
    let pass = 1;
    const visited = new Set();
    const nodePasses = new Map();

    const traversal = async (nodeId, currentPass) => {
      if(visited.has(nodeId)){
        return; 
      }

      visited.add(nodeId);
      nodePasses.set(nodeId, currentPass); 

      onUpdate({
        visitedNodes: new Set(visited), 
        currentNode: nodeId, 
        nodeLevels: new Map(nodePasses)  
      });

      await this.sleep(800); 

      const neighbors = graph.getNeighbors(nodeId);
      const unvisited = []; 

      neighbors.forEach(neighbor => {
        if(!visited.has(neighbor.id)){
          unvisited.push(neighbor)
        }
      });

      if(unvisited.length === 0){
        pass += 1; 
        return; 
      }

      for(let i = 0; i < unvisited.length; i++){
        const neighbor = unvisited[i].id; 
        if(i === 0){
          await traversal(unvisited[i].id, currentPass); 
        }
        await traversal(unvisited[i].id, pass++); 
        
      }

    };

    await traversal(startNodeId, pass); 

    onUpdate({ 
      currentNode: null,
      nodeLevels: new Map(nodePasses)
    });

  }

  static async dijkstra(graph, startNodeId, endNodeId, onUpdate) {
    const pq = new PriorityQueue(); 
    const dist = new Array(graph.nodes.length).fill(Number.POSITIVE_INFINITY); 
    const prev = new Array(graph.nodes.length).fill(-1); 
    const visited = new Set(); 
    const pathNodes = new Map(); 
    const highlightedEdges = [];

    dist[startNodeId] = 0; 
    prev[startNodeId] = -1; 
    pq.enqueue(startNodeId, 0); 

    while(!pq.isEmpty()){
      const {value: n, priority: d} = pq.dequeue();

      if(visited.has(n)){
        continue; 
      }

      visited.add(n); 

      onUpdate({
        visitedNodes: new Set(visited),
        currentNode: n,
        distances: [...dist] 
      });

      await this.sleep(800);

      if (n === endNodeId){
        console.log(dist[n]); 
        break; 
      }

      if(d > dist[n]) continue; 

      const neighbors = graph.getNeighbors(n); 

      neighbors.forEach(neighbor => {

        const {id: neighborId, weight: edgeWeight} = neighbor; 
        const neightborDist = dist[n] + edgeWeight; 
        
        if(dist[neighborId] > neightborDist){
          dist[neighborId] = neightborDist; 
          prev[neighborId] = n;
          pq.enqueue(neighborId, neightborDist); 
        }
      });
    }

    if(endNodeId !== null && visited.has(endNodeId)){
      const path = [];
      let curr = endNodeId; 

      while(curr !== -1 && curr !== startNodeId){
        path.unshift(curr); 
        const parent = prev[curr]; 

        if (parent !== -1) {
          highlightedEdges.push({ from: parent, to: curr });
          pathNodes.set(curr, 3); 
        }

        curr = parent;
      }

      path.unshift(startNodeId); 

      onUpdate({
        visitedNodes: new Set(visited),
        currentNode: null,
        nodeLevels: new Map(pathNodes), 
        highlightedEdges: highlightedEdges,
        path: path,
        distances: [...dist]
      });
    } else {
      onUpdate({
        currentNode: null,
        nodeLevels: new Map(nodeLevels),
        highlightedEdges: []
      });
    }

  }

  static async prim(graph, startNodeId, onUpdate) {
    // TODO: Implement Prim's MST
    console.log('Prim not implemented yet');
    alert('TODO: Implement Prim\'s MST algorithm');
  }

  static async kruskal(graph, onUpdate) {
    // TODO: Implement Kruskal's MST
    console.log('Kruskal not implemented yet');
    alert('TODO: Implement Kruskal\'s MST algorithm');
  }
}

export default GraphAlgorithms;
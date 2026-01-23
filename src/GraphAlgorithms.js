// Algorithm implementations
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
      lvl += 1; 
      for(let i = 0; i < q.length; i++){
        const nodeId = q.shift(); 
        if (visited.has(nodeId)) {
          continue; 
        }
        visited.add(nodeId); 
        nodeLevels.set(nodeId, lvl); 
        onUpdate({visitedNodes: new Set(visited), currentNode: nodeId, nodeLevels: new Map(nodeLevels)});

        await this.sleep(800);

        const neighbors = graph.getNeighbors(nodeId); 

        neighbors.forEach(neihbor => {
          if(!visited.has(neighbors)){
            queue.push(neighbors.id); 
          }
        });

      }
    }

    onUpdate({ 
      currentNode: null,
      nodeLevels: new Map(nodeLevels)
    });
  }

  static async dfs(graph, startNodeId, onUpdate) {
    // TODO: Implement DFS
    console.log('DFS not implemented yet');
    alert('TODO: Implement DFS algorithm');
  }

  static async dijkstra(graph, startNodeId, endNodeId, onUpdate) {
    // TODO: Implement Dijkstra's algorithm
    console.log('Dijkstra not implemented yet');
    alert('TODO: Implement Dijkstra\'s algorithm');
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
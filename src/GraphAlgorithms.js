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
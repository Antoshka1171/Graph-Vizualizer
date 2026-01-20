// Graph data structure and operations
class GraphManager {
  constructor() {
    this.nodes = [];
    this.edges = [];
  }

  addNode(x, y, label, accepting = false) {
    const id = this.nodes.length;
    this.nodes.push({ id, x, y, label, accepting });
    return id;
  }

  addEdge(from, to, weight = '1', label = '', directed = false) {
    this.edges.push({ from, to, weight, label, directed });
  }

  removeNode(nodeId) {
    this.nodes = this.nodes.filter(n => n.id !== nodeId);
    this.edges = this.edges.filter(e => e.from !== nodeId && e.to !== nodeId);
  }

  removeEdge(from, to) {
    this.edges = this.edges.filter(e => !(e.from === from && e.to === to));
  }

  clear() {
    this.nodes = [];
    this.edges = [];
  }

  getNode(nodeId) {
    return this.nodes.find(n => n.id === nodeId);
  }

  getNeighbors(nodeId) {
    return this.edges
      .filter(e => e.from === nodeId || (!e.directed && e.to === nodeId))
      .map(e => ({
        id: e.from === nodeId ? e.to : e.from,
        weight: parseInt(e.weight || 1)
      }));
  }

  toggleAccepting(nodeId) {
    const node = this.getNode(nodeId);
    if (node) node.accepting = !node.accepting;
  }
}

export default GraphManager;
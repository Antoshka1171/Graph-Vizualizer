// Canvas rendering class
class GraphRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
  }

  clear() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  drawEdges(edges, nodes, highlightedEdges = []) {
    edges.forEach(edge => {
      const fromNode = nodes.find(n => n.id === edge.from);
      const toNode = nodes.find(n => n.id === edge.to);
      if (!fromNode || !toNode) return;

      const isHighlighted = highlightedEdges.some(
        he => (he.from === edge.from && he.to === edge.to)
      );

      this.ctx.beginPath();
      this.ctx.strokeStyle = isHighlighted ? '#10b981' : '#64748b';
      this.ctx.lineWidth = isHighlighted ? 3 : 2;

      if (edge.directed) {
        this.drawArrow(fromNode.x, fromNode.y, toNode.x, toNode.y);
      } else {
        this.ctx.moveTo(fromNode.x, fromNode.y);
        this.ctx.lineTo(toNode.x, toNode.y);
        this.ctx.stroke();
      }

      const midX = (fromNode.x + toNode.x) / 2;
      const midY = (fromNode.y + toNode.y) / 2;
      this.ctx.fillStyle = '#1e293b';
      this.ctx.font = 'bold 14px sans-serif';
      this.ctx.fillText(edge.weight || edge.label || '', midX + 5, midY - 5);
    });
  }

  drawNodes(nodes, selectedNode, startNode, endNode, visitedNodes = new Set(), currentNode = null, nodeLevels = new Map()) {
    nodes.forEach(node => {
      const isSelected = selectedNode === node.id;
      const isStart = startNode === node.id;
      const isEnd = endNode === node.id;
      const isVisited = visitedNodes.has(node.id);
      const isCurrent = currentNode === node.id;
      const nodeLevels = nodeLevels.get(node.id);  

      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, 25, 0, 2 * Math.PI);

      if (isCurrent) {
        this.ctx.fillStyle = '#ffe600';
      } else if (isStart) {
        this.ctx.fillStyle = '#10b981';
      } else if (isEnd) {
        this.ctx.fillStyle = '#ef4444';
      } else if (isVisited && nodeLevels !== undefined) {
        this.ctx.fillStyle = getLevelColor(nodeLevels); 
      } else if (isVisited) {
        this.ctx.fillStyle = '#8b5cf6';
      } else if (isSelected) {
        this.ctx.fillStyle = '#ffe600';
      } else {
        this.ctx.fillStyle = '#ffffff';
      }

      this.ctx.fill();
      this.ctx.strokeStyle = '#1e293b';
      this.ctx.lineWidth = isSelected ? 3 : 2;
      this.ctx.stroke();

      this.ctx.fillStyle = '#ffffff';
      this.ctx.font = 'bold 14px sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText(node.label, node.x, node.y);

      if (node.accepting) {
        this.ctx.beginPath();
        this.ctx.arc(node.x, node.y, 30, 0, 2 * Math.PI);
        this.ctx.strokeStyle = '#1e293b';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
      }
    });
  }

  getLevelColor(level){
    const colors = [
      '#9333ea', 
      '#a855f7', 
      '#c084fc', 
      '#e879f9', 
      '#f0abfc', 
      '#fbbf24', 
      '#fb923c', 
      '#f97316', 
      '#ef4444',
    ];

    return colors[level % 10]; 
    
  }

  drawArrow(fromX, fromY, toX, toY) {
    const headlen = 10;
    const angle = Math.atan2(toY - fromY, toX - fromX);
    const nodeRadius = 25;

    const endX = toX - nodeRadius * Math.cos(angle);
    const endY = toY - nodeRadius * Math.sin(angle);

    this.ctx.moveTo(fromX, fromY);
    this.ctx.lineTo(endX, endY);
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.moveTo(endX, endY);
    this.ctx.lineTo(endX - headlen * Math.cos(angle - Math.PI / 6), endY - headlen * Math.sin(angle - Math.PI / 6));
    this.ctx.moveTo(endX, endY);
    this.ctx.lineTo(endX - headlen * Math.cos(angle + Math.PI / 6), endY - headlen * Math.sin(angle + Math.PI / 6));
    this.ctx.stroke();
  }

  render(graph, selectedNode, startNode, endNode, visitedNodes, currentNode, highlightedEdges, connectingFrom, nodeLevels) {
    this.clear();
    this.drawEdges(graph.edges, graph.nodes, highlightedEdges);
    this.drawNodes(graph.nodes, connectingFrom || selectedNode, startNode, endNode, visitedNodes, currentNode, nodeLevels);
  }
}

export default GraphRenderer;
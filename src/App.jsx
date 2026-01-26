import React, { useState, useRef, useEffect } from "react";
import { Play, Trash2, RotateCcw, Plus } from "lucide-react";
import GraphManager from './GraphManager';
import GraphRenderer from './GraphRenderer';
import GraphAlgorithms from './GraphAlgorithms';
import algorithmExplanations from './explanations';

const GraphVisualizer = () => {
  const [graph] = useState(() => new GraphManager());
  const [mode, setMode] = useState('graph');
  const [selectedNode, setSelectedNode] = useState(null);
  const [connectingFrom, setConnectingFrom] = useState(null);
  const [algorithm, setAlgorithm] = useState('bfs');
  const [startNode, setStartNode] = useState(null);
  const [endNode, setEndNode] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [visitedNodes, setVisitedNodes] = useState(new Set());
  const [currentNode, setCurrentNode] = useState(null);
  const [highlightedEdges, setHighlightedEdges] = useState([]);
  const [, forceUpdate] = useState({});
  const [nodeLevels, setNodeLevels] = useState(new Map()); 
  const [dijkstraDist, setDijkstraDist] = useState([]); 
  
  const canvasRef = useRef(null);
  const rendererRef = useRef(null);

  const graphAlgorithms = [
    { value: 'bfs', label: 'Breadth-First Search' },
    { value: 'dfs', label: 'Depth-First Search' },
    { value: 'dijkstra', label: 'Dijkstra\'s Shortest Path' },
    { value: 'prim', label: 'Prim\'s MST' },
    { value: 'kruskal', label: 'Kruskal\'s MST' }
  ];

  useEffect(() => {
    if (canvasRef.current && !rendererRef.current) {
      rendererRef.current = new GraphRenderer(canvasRef.current);
    }
  }, []);

  useEffect(() => {
    if (rendererRef.current) {
      rendererRef.current.render(
        graph,
        selectedNode,
        startNode,
        endNode,
        visitedNodes,
        currentNode,
        highlightedEdges,
        connectingFrom,
        nodeLevels,
        dijkstraDist,
      );
    }
  }, [graph.nodes, graph.edges, selectedNode, connectingFrom, startNode, 
    endNode, visitedNodes, currentNode, highlightedEdges, nodeLevels, dijkstraDist,]);

  const getClickedNode = (x, y) => {
    return graph.nodes.find(node =>
      Math.sqrt((node.x - x) ** 2 + (node.y - y) ** 2) < 25
    );
  };

  const handleCanvasClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clickedNode = getClickedNode(x, y);

    if (clickedNode) {
      if (connectingFrom !== null) {
        if (connectingFrom !== clickedNode.id) {
          const label = mode === 'fsm' ? prompt('Enter transition symbol:') || '' : null;
          const weight = mode === 'graph' ? prompt('Enter edge weight (leave empty for 1):') : null;
          graph.addEdge(
            connectingFrom,
            clickedNode.id,
            weight || '1',
            label,
            mode === 'fsm' //|| algorithm === 'dijkstra'
          );
          forceUpdate({});
        }
        setConnectingFrom(null);
        setSelectedNode(clickedNode.id);
      } else {
        if(selectedNode === clickedNode.id){
          setSelectedNode(null);
        } else {
          setSelectedNode(clickedNode.id);
        }
      }
    } else if (!connectingFrom) {
      const nodeId = graph.nodes.length;
      const label = mode === 'fsm' ? `q${nodeId}` : String.fromCharCode(65 + nodeId);
      graph.addNode(x, y, label, false);
      setSelectedNode(nodeId);
      forceUpdate({});
    }
  };

  const handleCanvasRightClick = (e) => {
    e.preventDefault();
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clickedNode = getClickedNode(x, y);
    if (clickedNode == null) return;
    const id = clickedNode.id; 

    if (startNode === id) {
      setStartNode(null);
      return;
    }
    if (endNode === id) {
      setEndNode(null);
      return;
    }

    if (endNode === null) {
      if (startNode === null) {
        setStartNode(id);
      } else {
        setEndNode(id);
      }
      return;
    }

    setStartNode(id);
    setEndNode(null);
  };

  const handleCanvasDoubleClick = (e) => {
    if (mode !== 'fsm') return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clickedNode = getClickedNode(x, y);

    if (clickedNode) {
      graph.toggleAccepting(clickedNode.id);
      forceUpdate({});
    }
  };

  const startConnecting = () => {
    if (selectedNode !== null) {
      setConnectingFrom(selectedNode);
    }
  };

  const deleteSelected = () => {
    if (selectedNode !== null) {
      graph.removeNode(selectedNode);
      if (startNode === selectedNode) setStartNode(null);
      if (endNode === selectedNode) setEndNode(null);
      setSelectedNode(null);
      forceUpdate({});
    }
  };

  const clearGraph = () => {
    graph.clear();
    setSelectedNode(null);
    setConnectingFrom(null);
    setStartNode(null);
    setEndNode(null);
    setVisitedNodes(new Set());
    setNodeLevels(new Map()); 
    setCurrentNode(null);
    setHighlightedEdges([]);
    forceUpdate({});
  };

  const runAlgorithm = async () => {
    if (graph.nodes.length === 0) return;
    
    setIsPlaying(true);
    const start = startNode !== null ? startNode : graph.nodes[0].id;

    const onUpdate = ({ visitedNodes, currentNode, path, highlightedEdges, nodeLevels, distances }) => {
      if (visitedNodes) setVisitedNodes(visitedNodes);
      if (currentNode !== undefined) setCurrentNode(currentNode);
      if (highlightedEdges) setHighlightedEdges(highlightedEdges);
      if (nodeLevels) setNodeLevels(nodeLevels);
      if (distances) setDijkstraDist(distances);
    };

    try {

      if (algorithm !== 'dijkstra') {
        setDijkstraDist([]);
        setHighlightedEdges([]);
      }
      if (algorithm !== 'prim' && algorithm !== 'kruskal') {
        setHighlightedEdges([]);
      }

      if (algorithm === 'bfs') {
        await GraphAlgorithms.bfs(graph, start, onUpdate);
      } else if (algorithm === 'dfs') {
        await GraphAlgorithms.dfs(graph, start, onUpdate);
      } else if (algorithm === 'dijkstra' && endNode !== null) {
        await GraphAlgorithms.dijkstra(graph, start, endNode, onUpdate);
      } else if (algorithm === 'prim') {
        await GraphAlgorithms.prim(graph, start, onUpdate);
      } else if (algorithm === 'kruskal') {
        await GraphAlgorithms.kruskal(graph, onUpdate);
      }
      
    } catch (error) {
      console.error('Algorithm error:', error);
    }

    setIsPlaying(false);
  };

  const resetVisualization = () => {
    setVisitedNodes(new Set());
    setCurrentNode(null);
    setHighlightedEdges([]);
    setNodeLevels(new Map()); 
    setDijkstraDist([]);
  };


  const ExplanationPanel = ({ algorithm, mode }) => {
    const explanation = mode === 'fsm' 
      ? algorithmExplanations.fsm 
      : algorithmExplanations[algorithm];
    
    if (!explanation) return null;

    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-3">
          {explanation.title}
        </h2>
        
        <p className="text-slate-700 mb-4">
          {explanation.description}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">
              How It Works
            </h3>
            <ol className="list-decimal list-inside space-y-1 text-slate-600">
              {explanation.howItWorks.map((step, index) => (
                <li key={index} className="text-sm">{step}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <div className="bg-blue-50 p-3 rounded-lg">
            <h4 className="font-semibold text-blue-900 text-sm mb-1">
              Time Complexity
            </h4>
            <p className="text-blue-800 text-sm font-mono">
              {explanation.complexity.time}
            </p>
          </div>

          <div className="bg-purple-50 p-3 rounded-lg">
            <h4 className="font-semibold text-purple-900 text-sm mb-1">
              Space Complexity
            </h4>
            <p className="text-purple-800 text-sm font-mono">
              {explanation.complexity.space}
            </p>
          </div>
        </div>

        <div className="mt-4 bg-amber-50 p-3 rounded-lg border border-amber-200">
          <h4 className="font-semibold text-amber-900 text-sm mb-1">
            Color Guide
          </h4>
          <p className="text-amber-800 text-sm">
            {explanation.colorMeaning}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto h-full flex flex-col gap-4">
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h1 className="text-4xl font-bold text-slate-800 mb-6">
            Graph Algorithm Visualizer
          </h1>
          
          <div className="flex flex-wrap gap-3 items-center mb-6">
            <div className="flex gap-2">
              <button
                onClick={() => { setMode('graph'); clearGraph(); }}
                className={`px-5 py-2.5 rounded-lg font-semibold transition-all ${
                  mode === 'graph' 
                    ? 'bg-blue-500 text-white shadow-md' 
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                Graph Algorithms
              </button>
              <button
                onClick={() => { setMode('fsm'); clearGraph(); }}
                className={`px-5 py-2.5 rounded-lg font-semibold transition-all ${
                  mode === 'fsm' 
                    ? 'bg-blue-500 text-white shadow-md' 
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                Finite State Machine
              </button>
            </div>

            {mode === 'graph' && (
              <select
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value)}
                className="px-4 py-2.5 rounded-lg border-2 border-slate-300 bg-white font-medium hover:border-blue-400 focus:border-blue-500 focus:outline-none"
              >
                {graphAlgorithms.map(alg => (
                  <option key={alg.value} value={alg.value}>{alg.label}</option>
                ))}
              </select>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={runAlgorithm}
              disabled={isPlaying || graph.nodes.length === 0}
              className="px-5 py-2.5 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-md transition-all flex items-center gap-2"
            >
              <Play size={18} /> Run Algorithm
            </button>

            <button
              onClick={startConnecting}
              disabled={selectedNode === null}
              className="px-5 py-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-md transition-all flex items-center gap-2"
            >
              <Plus size={18} /> Connect Nodes
            </button>

            <button
              onClick={deleteSelected}
              disabled={selectedNode === null}
              className="px-5 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-md transition-all flex items-center gap-2"
            >
              <Trash2 size={18} /> Delete Selected
            </button>

            <button
              onClick={resetVisualization}
              className="px-5 py-2.5 bg-purple-500 text-white rounded-lg hover:bg-purple-600 font-semibold shadow-md transition-all flex items-center gap-2"
            >
              <RotateCcw size={18} /> Reset Visualization
            </button>

            <button
              onClick={clearGraph}
              className="px-5 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold shadow-md transition-all flex items-center gap-2"
            >
              <Trash2 size={18} /> Clear All
            </button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2">How to Use:</h3>
            <div className="grid md:grid-cols-2 gap-2 text-sm text-blue-800">
              <div>Click canvas to add nodes</div>
              <div>Click node to select it</div>
              <div>Click Connect Nodes then click target node</div>
              <div>Right-click node to set start or end</div>
              {mode === 'fsm' && <div>Double-click node to toggle accepting state</div>}
              <div>Delete button to remove selected node</div>
            </div>
          </div>

          {connectingFrom !== null && (
            <div className="mt-4 p-3 bg-yellow-100 border border-yellow-400 rounded-lg text-yellow-900 font-medium">
              Connecting from node {graph.getNode(connectingFrom)?.label} - click target node
            </div>
          )}

          {selectedNode !== null && !connectingFrom && (
            <div className="mt-4 p-3 bg-purple-100 border border-purple-400 rounded-lg text-purple-900 font-medium">
              Selected node: {graph.getNode(selectedNode)?.label}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 flex-1 flex flex-col">
          <div className="flex-1 flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={1200}
              height={600}
              onClick={handleCanvasClick}
              onContextMenu={handleCanvasRightClick}
              onDoubleClick={handleCanvasDoubleClick}
              className="border-2 border-slate-300 rounded-lg cursor-crosshair bg-slate-50"
              style={{ maxWidth: '100%', maxHeight: '600px', border: '2px solid black' }}
            />
          </div>
          
          <div className="mt-4 flex gap-6 text-sm text-slate-600">
            <div>Nodes: {graph.nodes.length}</div>
            <div>Edges: {graph.edges.length}</div>
            {startNode !== null && <div>Start: {graph.getNode(startNode)?.label}</div>}
            {endNode !== null && <div>End: {graph.getNode(endNode)?.label}</div>}
          </div>

          <ExplanationPanel algorithm={algorithm} mode={mode} />

        </div>
      </div>
    </div>
  );
};

export default GraphVisualizer;

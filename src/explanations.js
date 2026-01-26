const algoExplanations = {
  bfs: {
    title: "Breadth-First Search (BFS)",
    description:
      "BFS explores all neighbors at the current depth before moving to nodes at the next depth level.",
    howItWorks: [
      "Start at the initial node and add it to a queue",
      "Remove the first node from the queue and visit it",
      "Add all unvisited neighbors to the end of the queue",
      "Repeat until the queue is empty"
    ],
    complexity: {
      time: "O(V + E) where V is vertices and E is edges",
      space: "O(V) for the queue and visited set"
    },
    colorMeaning:
      "Each color represents a different level or distance from the start node"
  },

  dfs: {
    title: "Depth-First Search (DFS)",
    description:
      "DFS explores as far as possible along one branch before backtracking to explore other paths.",
    howItWorks: [
      "Start at the initial node and mark it as visited",
      "Move to an unvisited neighbor and repeat the process",
      "Continue exploring deeper until no unvisited neighbors remain",
      "Backtrack to the most recent node with unvisited neighbors"
    ],
    complexity: {
      time: "O(V + E) where V is vertices and E is edges",
      space: "O(V) for the recursion stack or explicit stack"
    },
    colorMeaning:
      "Different colors represent the order or phase in which nodes are explored"
  },

  dijkstra: {
    title: "Dijkstra’s Shortest Path Algorithm",
    description:
      "Dijkstra’s algorithm finds the shortest path from a starting node to all other nodes in a weighted graph with non-negative edge weights.",
    howItWorks: [
      "Assign a distance of 0 to the start node and infinity to all other nodes",
      "Add the start node to a priority queue ordered by distance",
      "Remove the node with the smallest distance and visit it",
      "Check all outgoing edges and update distances if a shorter path is found",
      "Repeat until all reachable nodes have been visited"
    ],
    complexity: {
      time: "O((V + E) log V) using a priority queue",
      space: "O(V) for distance tracking and priority queue"
    },
    colorMeaning:
      "Node colors indicate visited status, and numbers show the shortest known distance from the start node"
  },

  prim: {
    title: "Prim’s Minimum Spanning Tree Algorithm",
    description:
      "Prim’s algorithm builds a minimum spanning tree by repeatedly adding the smallest edge that connects a visited node to an unvisited node.",
    howItWorks: [
      "Start with any node and mark it as part of the tree",
      "Add all edges from the current tree to a priority queue",
      "Select the smallest edge that connects to an unvisited node",
      "Add the edge and node to the tree",
      "Repeat until all nodes are included"
    ],
    complexity: {
      time: "O((V + E) log V) using a priority queue",
      space: "O(V + E) for the graph and auxiliary structures"
    },
    colorMeaning:
      "Highlighted edges represent the growing minimum spanning tree"
  },

  kruskal: {
    title: "Kruskal’s Minimum Spanning Tree Algorithm",
    description:
      "Kruskal’s algorithm builds a minimum spanning tree by adding edges in increasing order of weight while avoiding cycles.",
    howItWorks: [
      "Sort all edges in the graph by increasing weight",
      "Initialize each node as its own separate set",
      "Add the smallest edge that connects two different sets",
      "Merge the sets of the connected nodes",
      "Repeat until the tree spans all nodes"
    ],
    complexity: {
      time: "O(E log E) due to edge sorting",
      space: "O(V) for the union-find data structure"
    },
    colorMeaning:
      "Highlighted edges indicate edges selected for the minimum spanning tree"
  },

  fsm: {
    title: "Finite State Machine (FSM)",
    description:
      "A finite state machine models a system with a fixed number of states and transitions between them based on input symbols.",
    howItWorks: [
      "Define a set of states and an initial starting state",
      "Define transitions between states based on input symbols",
      "Process input symbols one at a time",
      "Move between states according to the transition rules",
      "Accept or reject input based on the final state"
    ],
    complexity: {
      time: "O(n) where n is the length of the input string",
      space: "O(1) since the number of states is fixed"
    },
    colorMeaning:
      "Accepting states are visually distinguished from non-accepting states"
  }
};

export default algoExplanations;

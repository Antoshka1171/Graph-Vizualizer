const algoExplanations = {
    bfs: {
        title: "Breadth-First Search (BFS)",
        description: "BFS explores all neighbors at the current depth before moving to nodes at the next depth level.",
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
        colorMeaning: "Each color represents a different level/distance from the start node"
    },
    dfs: {
        title: "",
        description: "",
        howItWorks: [
        "",
        ],
        complexity: {
        time: "",
        space: "",
        },
        colorMeaning: "",
    },
    dijkstra: {
        title: "",
        description: "",
        howItWorks: [
        "",
        ],
        complexity: {
        time: "",
        space: "",
        },
        colorMeaning: "",
    },
    prim: {
        title: "",
        description: "",
        howItWorks: [
        "",
        ],
        complexity: {
        time: "",
        space: "",
        },
        colorMeaning: "",
    },
    kruskal: {
        title: "",
        description: "",
        howItWorks: [
        "",
        ],
        complexity: {
        time: "",
        space: "",
        },
        colorMeaning: "",
    },
    fsm: {
        title: "",
        description: "",
        howItWorks: [
        "",
        ],
        complexity: {
        time: "",
        space: "",
        },
        colorMeaning: "",
    }
};

export default algoExplanations; 
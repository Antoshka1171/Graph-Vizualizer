class PriorityQueue {
  constructor() {
    this.heap = [];
  }

  enqueue(value, priority) {
    this.heap.push({ value, priority });
    this._bubbleUp();
  }

  dequeue() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this._bubbleDown();
    return min;
  }

  _bubbleUp() {
    let idx = this.heap.length - 1;

    while (idx > 0) {
      const parent = Math.floor((idx - 1) / 2);
      if (this.heap[parent].priority <= this.heap[idx].priority) break;

      [this.heap[parent], this.heap[idx]] =
        [this.heap[idx], this.heap[parent]];

      idx = parent;
    }
  }

  _bubbleDown() {
    let idx = 0;
    const length = this.heap.length;

    while (true) {
      let left = 2 * idx + 1;
      let right = 2 * idx + 2;
      let smallest = idx;

      if (left < length &&
          this.heap[left].priority < this.heap[smallest].priority) {
        smallest = left;
      }

      if (right < length &&
          this.heap[right].priority < this.heap[smallest].priority) {
        smallest = right;
      }

      if (smallest === idx) break;

      [this.heap[idx], this.heap[smallest]] =
        [this.heap[smallest], this.heap[idx]];

      idx = smallest;
    }
  }

  isEmpty() {
    return this.heap.length === 0;
  }
}

export default PriorityQueue; 
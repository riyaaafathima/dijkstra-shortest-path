
class MinHeap {
    heap: [string, number][] = [];

    heappush(value: [string, number]): void {
        this.heap.push(value);
        this.heapifyUp();
    }

    heappop(): [string, number] | undefined {
        if (this.heap.length === 0) return undefined;

        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        const min = this.heap[0];

        this.heap[0] = this.heap.pop()!;
        this.heapifyDown();

        return min;
    }
    public getLength(){
        return this.heap.length
    }
    private heapifyUp(): void {
        let index = this.heap.length - 1;

        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);

            if (this.heap[parent][1] <= this.heap[index][1]) break;

            [this.heap[parent], this.heap[index]] =
                [this.heap[index], this.heap[parent]];

            index = parent;
        }
    }

    private heapifyDown(): void {
        let index = 0;

        while (true) {
            let smallest = index;

            const left = 2 * index + 1;
            const right = 2 * index + 2;

            if (
                left < this.heap.length &&
                this.heap[left][1] < this.heap[smallest][1]
            ) {
                smallest = left;
            }

            if (
                right < this.heap.length &&
                this.heap[right][1] < this.heap[smallest][1]
            ) {
                smallest = right;
            }

            if (smallest === index) break;

            [this.heap[index], this.heap[smallest]] =
                [this.heap[smallest], this.heap[index]];

            index = smallest;
        }
    }

    peek(): [string, number] | undefined {
        return this.heap[0];
    }
}

export default MinHeap
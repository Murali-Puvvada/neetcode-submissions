class MedianFinder {
    constructor() {
        this.small = new PriorityQueue((a, b) => b - a);
        this.large = new PriorityQueue((a, b) => a - b);
    }

    /**
     *
     * @param {number} num
     * @return {void}
     */
    addNum(num) {
        if (this.small.isEmpty() || num <= this.small.front()) {
            this.small.enqueue(num);
        } else {
            this.large.enqueue(num);
        }

        if (this.small.size() > this.large.size() + 1) {
            this.large.enqueue(this.small.dequeue());
        } else if (this.large.size() > this.small.size() + 1) {
            this.small.enqueue(this.large.dequeue());
        }
    }

    /**
     * @return {number}
     */
    findMedian() {
        if ((this.small.size() + this.large.size()) % 2 === 0) {
            return (this.small.front() + this.large.front()) / 2;
        } else if (this.small.size() > this.large.size()) {
            return this.small.front();
        } else {
            return this.large.front();
        }
    }
}

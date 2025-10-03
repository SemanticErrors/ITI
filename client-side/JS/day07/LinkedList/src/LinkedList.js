class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

export default class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    addFront(data) {
        const newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
        return this;
    }

    addBack(data) {
        const newNode = new Node(data);
        
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
        return this;
    }

    popFront() {
        if (!this.head) {
            return null;
        }
        
        const removedData = this.head.data;
        this.head = this.head.next;
        this.size--;
        return removedData;
    }

    popBack() {
        if (!this.head) {
            return null;
        }

        if (!this.head.next) {
            const removedData = this.head.data;
            this.head = null;
            this.size--;
            return removedData;
        }

        let current = this.head;
        while (current.next.next) {
            current = current.next;
        }
        
        const removedData = current.next.data;
        current.next = null;
        this.size--;
        return removedData;
    }

    reverse() {
        let previous = null;
        let current = this.head;
        let next = null;

        while (current) {
            next = current.next;
            current.next = previous;
            previous = current;
            current = next;
        }

        this.head = previous;
        return this;
    }

    toArray() {
        const result = [];
        let current = this.head;
        while (current) {
            result.push(current.data);
            current = current.next;
        }
        return result;
    }

    isEmpty() {
        return this.head === null;
    }

    getSize() {
        return this.size;
    }
}


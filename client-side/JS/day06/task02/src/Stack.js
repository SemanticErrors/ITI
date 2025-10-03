const LinkedList = require("./LinkedList");

class Stack {
    constructor() {
        this.list = new LinkedList();
    }

    push(value) {
        this.list.insertNode(value);
    }

    pop() {
        return this.list.removeTopNode();
    }

    top() {
        return this.list.getHead();
    }

    print() {
        this.list.print();
    }
}

module.exports = Stack;
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  insertNode(value) {
    const newNode = new Node(value);
    newNode.next = this.head; 
    this.head = newNode;
    this.size++;
  }

  removeTopNode() {
    if (this.isEmpty()) return null;

    const removedValue = this.head.value;
    this.head = this.head.next;
    this.size--;

    return removedValue;
  }

  getHead() {
    return this.isEmpty() ? null : this.head.value;
  }

  isEmpty() {
    return this.size === 0;
  }

  print() {
    let curr = this.head;
    let result = "Stack values: [";
    while (curr) {
      result += curr.value + ", ";
      curr = curr.next;
    }
    result += "null]";
    console.log(result);
  }
}

module.exports = LinkedList;

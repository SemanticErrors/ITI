const Stack = require("./src/Stack");

const stack = new Stack();

stack.push(100);
stack.push(999);
stack.push(965);

stack.print();

stack.pop();
stack.print();
console.log(stack.top());

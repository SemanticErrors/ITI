// 1. Predict output order of code using hoisting concepts
// console.log(a()); // "A" - function declarations are hoisted
// console.log(b()); // TypeError - b is undefined at the time of calling

console.log(a());
var b = function(){ return 'B'; };
function a(){ return 'A'; }
console.log(b());
//function declarations (a) are hoisted completely. 
//function expressions (b) are hoisted only in name (as undefined), so calling them before assignment error.


// 2. Rewrite a function declaration sum(a,b) into a function expression stored in a variable named add and confirm both produce same result for (3,4).
// Function declaration
function sum(a, b) {
    return a + b;
}

// Function expression
var add = function(a, b) {
    return a + b;
};

console.log(sum(3, 4)); // 7
console.log(add(3, 4)); // 7


// 3. Create a named function expression assigned to var factorial. Use the internal name ONLY for recursion. Log factorial(5). Show (comment) that the internal name is not global.
var factorial = function fact(n) {
    if (n <= 1) return 1;
    return n * fact(n - 1); // Using internal name for recursion
};

console.log(factorial(5)); // 120
// console.log(fact(5)); // ReferenceError: fact is not defined


// 4. Write a function showInfo that logs arguments.length and each argument. Call it with 0, then 2, then 5 arguments.
function showInfo() {
    console.log('arguments.length:', arguments.length);
    for (let i = 0; i < arguments.length; i++) {
        console.log('arg[' + i + ']:', arguments[i]);
    }
}

showInfo();               // 0 arguments
showInfo('Alice', 42);    // 2 arguments
showInfo(1, 2, 3, 4, 5);  // 5 arguments


//5. Write a function mutate(x,y) that changes x and y inside and shows arguments[0] / arguments[1] before and after. Explain result in a comment.
function mutate(x, y) {
    console.log('Before:', arguments[0], arguments[1]);
    x = x * 2;
    y = y + 1;
    console.log('After:', arguments[0], arguments[1]);
}

mutate(10, 5); // primitives passed, arguments stay unchanged


//6. Implement sumAll() using only the arguments object (no arrays) to total all numeric arguments. Test sumAll(2,5,3) and sumAll().

function sumAll() {
    var total = 0;
    for (var i = 0; i < arguments.length; i++) {
        total += arguments[i];
    }
    return total;
}

console.log(sumAll(2, 5, 3));
console.log(sumAll());       


//7.  Implement sumAll() using only the arguments object but with the Array method reduce.

function sumAll() {
    return Array.prototype.reduce.call(arguments, (acc, val) => acc + val, 0);
}

console.log(sumAll(2, 5, 3));
console.log(sumAll());        


// 8. Write describeValue that returns different strings based on number of args: 0 -> 'none', 1 -> 'one:'+val, 2 -> 'two:'+a+','+b else 'too many'.

function describeValue() {
    if (arguments.length === 0) return 'none';
    if (arguments.length === 1) return 'one:' + arguments[0];
    if (arguments.length === 2) return 'two:' + arguments[0] + ',' + arguments[1];
    return 'too many';
}

console.log(describeValue());
console.log(describeValue(5));
console.log(describeValue('a', 'b'));
console.log(describeValue(1,2,3));


// 9. Create an array funcs of three small anonymous functions that transform a number. Apply them in order to start = 10 (loop). Log final result.

var funcs = [
    function(n) { return n + 1; },
    function(n) { return n * 2; },
    function(n) { return n - 5; } 
];

var start = 10;
for (var i = 0; i < funcs.length; i++) {
    start = funcs[i](start);
}

console.log(start); // 17


//10. Write makeMultiplier(factor) returning a function(n) that multiplies. Create double and triple; test with 7.

function makeMultiplier(factor) {
    return function(n) {
        return n * factor;
    };
}

var double = makeMultiplier(2);
var triple = makeMultiplier(3);

console.log(double(7));
console.log(triple(7));

// 11. Implement once(fn) runs fn only first time, returns its return value. Test with a function that logs and returns a string.
function once(fn) {
  let called = false;
  let result;
  return function() {
    if (!called) {
      result = fn();
      called = true;
    }
    return result;
  };
}
const helloOnce = once(() => {
  console.log('Running the function...');
  return 'Hello, world!';
});

console.log(helloOnce());

//12. (Bonus) Modify once so subsequent calls return the FIRST result (like a memo of zero-arg function). Keep original version comment above for comparison.
function once(fn) {
  let result;
  let called = false;
  return function() {
    if (!called) {
      result = fn();
      called = true;
    }
    return result;
  };
}

const testOnce = once(() => {
  console.log('Running the function...');
  return 'First Call Result';
});


//13. (Bonus) Implement makeCounter(start) that returns { inc: fn, dec: fn, value: fn }. State stays private. Demonstrate two independent counters.
function makeCounter(start) {
  let count = start;
  return {
    inc: function() { count++; },
    dec: function() { count--; },
    value: function() { return count; }
  };
}

//14. makeAdder(start) returns a function that adds its argument to internal total and returns current total each call. Demonstrate separate instances.
function makeAdder(start) {
  let total = start;
  return function(num) {
    total += num;
    return total;
  };
}


//15. Implement memoize1(fn). Show it caches slowSquare(9) twice (timing optional comment).
function memoize1(fn) {
  const cache = {};
  return function(arg) {
    if (cache.hasOwnProperty(arg)) {
      console.log('Cache hit for:', arg);
      return cache[arg];
    } else {
      console.log('Cache miss for:', arg);
      const result = fn(arg);
      cache[arg] = result;
      return result;
    }
  };
}

//16. (Bonus) Implement memoizeN(fn) that supports any number of primitive args by joining them with '|' as a key. Show with add3(a,b,c).
function memoizeN(fn) {
  const cache = {};
  return function(...args) {
    const key = args.join('|');
    if (cache.hasOwnProperty(key)) {
      console.log('Cache hit for:', key);
      return cache[key];
    } else {
      console.log('Cache miss for:', key);
      const result = fn(...args);
      cache[key] = result;
      return result;
    }
  };
}

//17. Make object user with name and method sayHi logging 'Hi NAME'. Call sayHi, then assign var f = user.sayHi; call f(). Explain (comment) output difference.
const user = {
  name: 'John',
  sayHi: function() {
    console.log(`Hi ${this.name}`);
  }
};


//18. Re-use sayHi but call it with another object { name: 'Sara' } using two different ways.
user.sayHi.call({ name: 'Sara' });
user.sayHi.apply({ name: 'Sara' });

//19. Create greeter.greet(greeting,sign). Use apply to invoke it on { name: 'Ali' } with 'Hello','!'.
const greeter = {
  greet: function(greeting, sign) {
    console.log(`${greeting} ${this.name}${sign}`);
  }
};


//20. Bind greet to { name:'Lara' } as greetLara (no preset greeting). Call with different greetings.
const greetLara = greeter.greet.bind({ name: 'Lara' });


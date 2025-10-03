// 1- Function that greets a user, using a default parameter for the name.
function greetUser(name = "Guest") {
    return `Hello, ${name}!`;
}
console.log(greetUser());
console.log(greetUser("Youssef"));

// 2- Function that calculates the total price with a default tax rate parameter.
function calculateTotal(price, taxRate = 0.1) {
    return price + price * taxRate;
}
console.log(calculateTotal(100));
console.log(calculateTotal(100, 0.2));

// 3- Function that creates a user object, using a default role parameter.
function createUser(username, role = "user") {
    return { username, role };
}
console.log(createUser("Alice"));
console.log(createUser("Bob", "admin"));

// 4- Function that multiplies any number of arguments using the rest operator.
function multiplyAll(...numbers) {
    return numbers.reduce((acc, num) => acc * num, 1);
}
console.log(multiplyAll(2, 3, 4));

// 5- Function that multiplies the first argument by the sum of all the rest using the rest operator.
function multiplyFirstBySum(first, ...rest) {
    const sum = rest.reduce((acc, num) => acc + num, 0);
    return first * sum;
}
console.log(multiplyFirstBySum(2, 3, 4, 5));

// 6- Function that takes a variable number of strings and returns them as a single array.
function collectStrings(...strings) {
    return strings;
}
console.log(collectStrings("one", "two", "three"));

// 7- Create a new array by combining two arrays using the spread operator.
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinedArray = [...arr1, ...arr2];
console.log(combinedArray);

// 8- Copy an array using the spread operator.
const originalArray = [10, 20, 30];
const copiedArray = [...originalArray];
console.log(copiedArray);

// 9- Merge two objects into one using the spread operator.
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const mergedObject = { ...obj1, ...obj2 };
console.log(mergedObject);

// 10- Update a property in an object using the spread operator to create a new object.
const user = { name: "Ahmed", age: 25 };
const updatedUser = { ...user, age: 26 };
console.log(updatedUser);

// 11- Destructure an array to get the first and second elements into variables.
const numbers = [100, 200, 300];
const [firstNum, secondNum] = numbers;
console.log(firstNum, secondNum);

// 12- Destructure an array to get the first element and the rest into another array.
const [firstElement, ...restElements] = numbers;
console.log(firstElement, restElements);

// 13- Destructure an object to extract two properties into variables.
const person = { name: "Zeyad", age: 2, city: "Menofia" };
const { name, age } = person;
console.log(name, age);

// 14- Destructure an object and rename the extracted properties.
const { name: personName, age: personAge } = person;
console.log(personName, personAge);

// 15- Function that takes an object as a parameter and uses destructuring in the parameter list.
function displayUser({ username, role }) {
    return `Username: ${username}, Role: ${role}`;
}
console.log(displayUser({ username: "Youssef", role: "SWE" }));

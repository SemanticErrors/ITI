// 1. Create a module file called 'utils.js' that exports a function named 'greetUser' which takes a name parameter and returns "Hello, [name]!". 
// Then import and use this function in another file.
import { greetUser } from './modules/utils.js';
import DataFetcher from './modules/DataFetcher.js'; // for 9th task

console.log(greetUser('Youssef'));


//2. Write a Promise that resolves after 2 seconds with the message "Task completed!". Use .then() to log the result to the console.
let prom = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Task completed!");
    }, 2000);
});

prom.then((message) => {
    console.log(message);
});


// 3. Create an async function called 'waitAndGreet' that uses setTimeout with a Promise to wait 1 second, then returns "Welcome!".
async function waitAndGreet() {
    const message = await new Promise((resolve) => {
        setTimeout(() => { resolve("Welcome!"); }, 1000);
    });

    return message;
}

waitAndGreet().then((msg) => {
    console.log(msg);
});


// 4. Write an async function that fetches user data from 'https://jsonplaceholder.typicode.com/users/1' and logs the user's name and email to the console.
async function fetchUserData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        const user = await response.json();

        console.log("Name:", user.name);
        console.log("Email:", user.email);
    } catch (error) {
        console.error("Errors may be proxy", error);
    }
}
fetchUserData();


async function fetchPostTitles() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const posts = await response.json();
        const titles = posts.slice(0, 3).map(post => post.title);
        return titles;
    } catch (error) {
        console.error("Errors may be proxy", error);
        return [];
    }
}

fetchPostTitles().then((titles) => {
    console.log(titles); 
});


// 6. Create a simple timer function using Promise that counts from 1 to 3, logging each number after 1 second intervals.
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function simpleTimer() {
    for (let i = 1; i <= 3; i++) {
        await delay(1000);
        console.log(i);
    }
}

simpleTimer();

// `7. Write a function that safely parses JSON data with try/catch. Test it with both valid JSON string '{"name": "Omar"}' and invalid JSON '{name: Omar}'.
function parseJSON(jsonString) {
    try {
        const data = JSON.parse(jsonString);
        console.log("Valid:", data);
        return data;
    } catch (error) {
        console.error("Invalid:", error.message);
        return null;
    }
}

parseJSON('{"name": "Omar"}');
parseJSON('{name: Omar}');


// 8. Create an async function that fetches data from 'https://jsonplaceholder.typicode.com/users/1/todos', converts it to JSON, and returns the count of completed todos.
async function getCompletedTodosCount() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1/todos');
        const todos = await response.json();
        const completedTodos = todos.filter(todo => todo.completed).length;

        return completedTodos;
    } catch (error) {
        console.error("Error may be proxy:", error);
        return 0;
    }
}

getCompletedTodosCount().then(count => {
    console.log("Completed todos:", count);
});


// 9. Build a simple module that exports a default class called 'DataFetcher' with a method 'getUser(id)' that fetches and returns user data from the JSONPlaceholder API.
const fetcher = new DataFetcher();

fetcher.getUser(1).then(user => {
    console.log("User data:", user);
});

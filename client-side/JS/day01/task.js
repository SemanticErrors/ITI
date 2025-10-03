// Hoisting 
console.log(globalVar)
var globalVar = "global"

if (true) {
    var userName = "youssef"
}
// the variable is defined in block scope which isn't defined by var
// it will as a global variable
console.log(userName)

//global variable 
console.log(globalVar)


function varDecTest() {
    var password = "123"
} 
// password is defined will not be visible outside the function
// console.log(password)



// Primitives in ES5

var numberVar = 5
var stringVar = "ITI-ISI"
var booleanVar = true
var undefinedVar
var nullVar = null
console.log(numberVar, stringVar, booleanVar, undefinedVar, nullVar)

console.log(typeof numberVar)
console.log(typeof stringVar)
console.log(typeof booleanVar)
console.log(typeof undefinedVar)

var numberObjectOne = new Number(5)
var numberObjectTwo = new Number(5)
console.log(typeof numberObject)

if (numberObjectOne == numberObjectTwo) {
    console.log("No differnece !!!")
}


// literal and constructor syntax

var literalNumber = 5
var constructorNumber = new Number(5)
console.log(literalNumber, constructorNumber)

var literalString = "str"
var constructorString = new String("str")
console.log(literalString, constructorString)

var literalBoolean = true
var constructorBoolean = new Boolean(true)
console.log(literalBoolean, constructorBoolean)

constructorString.customFunc = function() {console.log("hi")}
constructorString.customFunc()
literalNumber.customFunc = function() {console.log("hi")}
// literalNumber.customFunc()


var booleanConstructorBugs = new Boolean(false)

if (booleanConstructorBugs) {
    console.log("LOVE JS")
}


var x = 123.4567;
console.log(x.toFixed(2));
console.log(x.toPrecision(4));


var nanVar = 0 / 0
console.log(nanVar)
console.log(parseInt("youssef"))

if (isNaN(nanVar)) {
    console.log("nan test passed")
}


// Casting

console.log("10" + 2)
console.log("10" - 2)

console.log(String(100))

function isValidNumber(str) {
    var number = Number(str);

    if (!isNaN(number))
        console.log("Valid Number", number)
    else
        console.log("Invalid Number")

    return !isNaN(number)
}


isValidNumber("1236")
isValidNumber("a234")

function printNumbersTo(number) {
    currentNumber = 1
    while (currentNumber <= number) {
        console.log(currentNumber++)
    }
}
printNumbersTo(20)


function userInput() {
    sum = 0
    numbers = []

    do {
        var input = Number(prompt("Enter a Number"))

        if (Number.isFinite(input) && input != 0) {
            numbers.push(input)
        }
    } while(input != 0)
    
    for (var i = 0; i < numbers.length; i++) {
        sum += numbers[i]
    }
    console.log(sum)
}

userInput()


function dayOfTheWeek(index) {
    switch(index) {
        case 1:
            return "Saturday"
        case 2:
            return "Sunday"
        case 3:
            return "Monday"
        case 4:
            return "Tuesday"
        case 5:
            return "Wednesday"
        case 6:
            return "Thursday"
        case 7:
            return "Friday"
    }
}

function testTheDaysOfTheWeek() {
    for (var i = 1; i <= 7; i++)
        console.log(dayOfTheWeek(i))
}

testTheDaysOfTheWeek()
// // 1. Convert the string "258.90" to: (a) integer, (b) floating number. Store in two variables.
var a = parseInt("258.90")
var b = parseFloat("258.90")
console.log(a, b)

// // 2. Format the number 7.45678 to exactly 2 decimal places (string) then convert it back to a number.
var number = 7.45678

number = number.toFixed(2)
console.log(number)
console.log(typeof number)

number = parseFloat(number)
console.log(number);
console.log(typeof number)

// 3. Check if the value 'abc' is NaN. Also show a case where isNaN returns false for a non-number.
function checker(x){
    if(isNaN(x))
        return true
    return false;
}

console.log(checker("js"))
console.log(checker("34234"))


// 4. Floating point: Show that (0.1 + 0.2) != 0.3. Produce a corrected decimal string with exactly 1 decimal place using toFixed.
let x = 0.1 + 0.2;
console.log(x)
let correctResult = x.toFixed(1)
console.log(correctResult == 0.3)


// 5. Write a function to safely parse a string that may contain trailing text (e.g. "120px") returning the integer part or null if it starts with non-digit.
function parser(str){
    str = parseInt(str)
    if(isNaN(str))
        return null
    return str
}
console.log(parser("120px"))

// 6. Implement isFiniteNumber(value) that returns true only for finite numeric values (reject numeric strings, Infinity, NaN, null, etc.) WITHOUT using Number.isFinite. Provide 4 passing and 4 failing test examples (comments).

function isFiniteNumber(value) {
    if (typeof value === "number" && !isNaN(value) && value !== Infinity && value !== -Infinity)
        return true
    return false;
}

console.log(isFinite(42))
console.log(isFinite(0))
console.log(isFiniteNumber(-123.456))
console.log(isFiniteNumber(1e10))

console.log(isFiniteNumber("42"))
console.log(isFiniteNumber(NaN))
console.log(isFiniteNumber(Infinity))
console.log(isFiniteNumber(null))

// 7. Remove leading and trailing spaces from the string "   hello world  ".
var str = "   hello world  "
str = str.trim()
console.log(str)

// 8. Get the substring "script" from "javascript" using two different methods (slice + substring).
console.log("javascript".slice(4, 10))
console.log("javascript".substring(10, 4))


// 9. Count how many times the letter 'a' appears in "Banana Mania" (case-insensitive).
console.log("Banana Mania".split("a").length - 1);


// 10. Write a function reverseString(s) without using array reverse (iterate backwards).
function reverseString(str) {
    return str.split("").reduceRight(function (acc, cur){
        return acc + cur
    });
}
console.log(reverseString("youssef"))


// 11. Write a function capitalizeWords(sentence) that turns "hello there friend" into "Hello There Friend".
function capitalizeWords (sentence){
    return sentence.split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")
}
console.log(capitalizeWords("hello there friend"))

// 12. Extract the domain (without protocol and path) from a URL string like "https://example.com/path/to/page" (result: example.com) using indexOf + slice.
function extractDomain(url) {
    var protocolEnd = url.indexOf("://")
    var start = protocolEnd + 3;
    var end = url.indexOf("/", start)

    return url.slice(start, end)
}

console.log(extractDomain("https://example.com/path/to/page"))


// 13. Implement a simple substring search function naiveIndexOf(haystack, needle) that returns first index or -1 (do not call built-in indexOf inside the loop).
function naiveIndexOf(haystack, needle) {
    if (needle == "") 
        return 0

    for (var i = 0; i <= haystack.length - needle.length; i++) {
        for (var j = 0; j < needle.length; j++) {
            if (haystack[i + j] !== needle[j]) 
                break
            if (j === needle.length - 1) 
                return i
        }
    }
    return -1
}


// 14. Buggy code: var s = 'hello'; if (s.toUpperCase = 'HELLO') { console.log('match'); }  // Fix and explain issue.
var s = 'hello'; if (s.toUpperCase() == 'HELLO') { console.log('match'); }
// == and upperCase() 


// 15. Create an array of the numbers 1..5, then push 6 and unshift 0.
var arr = [1, 2, 3, 4, 5]
arr.push(6)
arr.unshift(0)

console.log(arr)

var firstElement = arr.shift()
var lastElement = arr.pop()

console.log(firstElement, lastElement)
var arr1 = [10, 20, 30, 40, 50]
var arr2 = []
arr2 = arr1.slice(0, 3)
console.log(arr2)

// 16. Remove the last element and store it. Remove the first element and store it.

var arr = [1, 2, 3, 4, 5]
arr.push(6)
arr.unshift(0)

var last = arr.pop()
var first = arr.shift()

// 17. Use slice to copy the first 3 elements of [10,20,30,40,50] into a new array.
var arr = [10, 20, 30, 40, 50]
var arr2 = []
arr2 = arr.slice(0, 3)
console.log(arr2)

// 18. Use splice on [1,2,3,4,5] to remove 3 and 4 and insert 'a','b'. Result should be [1,2,'a','b',5].

arr = [1, 2, 3, 4, 5]
arr.splice(2, 2, 'a', 'b')
console.log(arr)

// 19. Demonstrate the difference between slice and splice on the same starting array (show original after each).
//slice(start, end) -> returns a new array original is unchanged.
//splice(start, devareCount) -> removes elements from the original array, modifying it.


// 20. Create a sparse array by assigning index 7 on a fresh [] then log length.
arr = []
arr[7] = "Say My Name"
console.log(arr)
console.log(arr.length)


//21. Write a function compact(array) that returns a new array without falsy values (manual loop, no filter).
function compact(array) {
    var newArr = []

    for(var i=0; i < array.length; i++)
        if(array[i])
            newArr.push(array[i])
    
    return newArr;
}

// 22. Implement a manual array clone deepClone1D(a) for a 1D array without using slice/concat .
function deepClone1D(a) {
    var a2 = []
    
    for(var i = 0; i < a.length; i++)
        a2.push(a[i])
    
    return a2
}

// 23. Map [1,2,3] to their squares using map.
console.log([1, 2, 3].map(function (value) {
    return value ** 2
}))

// 24. Filter [5,10,15,20] to keep values >= 12.
console.log([5,10,15,20].filter(function (value) {
    if(value >= 12) 
        return value
}))

// 25. Reduce [2,4,6] to product.
console.log([2,4,6].reduce(function (acc, cur){
    return acc * cur
}, 1))


// 26. Implement arraySum(a) using reduce; then implement arraySumLoop(a) using a for loop. Confirm outputs equal.
function arraySum(a) {
    return a.reduce(function(sum, value) {
        return sum + value
    }, 0)
}

//27. Given ['Ali','Sara','Kareem'] produce ['A','S','K'] (first varters) without using map (use for loop).
var names = ['Ali','Sara','Kareem']
var firstChars = []

for (var i = 0; i < names.length; i++)
    firstChars.push(names[i][0])
console.log(firstChars)

//28. Implement unique(a) returning new array with duplicates removed (no ES6 Set). Complexity target: O(n^2) acceptable; comment how to improve.
function unique(a) {
    var result = []

    for (var i = 0; i < a.length; i++) 
        if (result.indexOf(a[i]) === -1) 
            result.push(a[i])

    return result
}

console.log(unique([1,2,2,3,1]))

// 29. Flatten one level: flatten1([1,[2,3],[4],5]) => [1,2,3,4,5] without using concat inside a loop (manual pushing and detection of Array).
function flatten1(arr) {
    var result = []

    for (var i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i]))
            for (var j = 0; j < arr[i].length; j++) {
                result.push(arr[i][j])
            }
        else
            result.push(arr[i])
    }

    return result;
}

console.log(flatten1([1,[2,3],[4],5]))

//31. Create object person with name and age; add a new property city after creation.
var person = { name: "Ali", age: 25 }
person.city = "Cairo"
console.log(person)


//32. Access a property via bracket notation with a dynamic key variable.
var key = "age";
person = { name: "Sara", age: 22 }
console.log(person[key])

//33. Write function countKeys(obj) returning number of own enumerable properties (use for-in).
function countKeys(obj) {
    var c = 0
    
    for (let key in obj)
        if (obj.hasOwnProperty(key))
            c++

    return c
}

// 39. List (as comments) 5 different values that coerce to false in ES5.
// false, 0, null, undefined, NaN

// 40. safeToBoolean(v): return true only if v is strictly true, 'true', 1, or '1'; else false.
function safeToBoolean(v) {
    return v === true || v === 'true' || v === 1 || v === '1'
}


// 41. Create a Date for Jan 1, 2025 00:00 local.
var date = new Date(2025, 0, 1, 0, 0, 0)
console.log(date)

// 42. Get the current year from new Date().
var currentYear = new Date().getFullYear()
console.log(currentYear)

//43. Write function daysBetween(d1, d2) returning whole day difference (ignore DST intricacies; ms/(1000*60*60*24)).
function daysBetween(d1, d2) {
    var diff = d2 - d1
    if (diff < 0)
        diff = diff * -1

    var days = Math.floor(diff / (1000 * 60 * 60 * 24))
    return days
}

// 44. Generate a random integer 1..100.
var randInt = Math.floor(Math.random() * 100) + 1
console.log(randInt)

//45. Round 4.567 to nearest integer, round down, and round up (three results).

var num = 4.567
console.log(Math.round(num))
console.log(Math.floor(num))
console.log(Math.ceil(num)) 

// 46. randomIntArray(n, min, max): return array of length n with random ints (loop + push).
function randomIntArray(n, min, max) {
    var arr = [];
    for (var i = 0; i < n; i++)
        arr.push(Math.floor(Math.random() * (max - min + 1)) + min)
    return arr
}

console.log(randomIntArray(10, 20, 30))

// 56. parsePriceList(str): Given "Apple:2.50;Orange:1.75;Banana:3" return object {Apple:2.5, Orange:1.75, Banana:3} (strings to numbers).
function parsePriceList(str) {
    var result = {}
    var items = str.split(";")
    
    for (var i = 0; i < items.length; i++) {
        var fields = items[i].split(":")
        var name = fields[0]
        var price = parseFloat(fields[1])
        result[name] = price
    }
    
    return result
}

//57. filterAndSortNumbers(mixedArray): keep only finite numbers then sort ascending (provide sample input and output). Use a numeric compare fn.
function filterAndSortNumbers(mixedArray) {
    let nums = []
    for (var i = 0; i < mixedArray.length; i++)
        if (typeof mixedArray[i] === "number" && isFinite(mixedArray[i]))
            nums.push(mixedArray[i])
    
    nums.sort(function(a, b) {
         return a - b
    });
    return nums
}
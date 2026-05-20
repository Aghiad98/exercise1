//////////////////////

/* ex111111 */

/* ex1 */
// Exercise 1 (String vs Number):
//  Create a variable that stores your name as a string and another that stores your age as a number. Log both along with their types.
// console.log("ex 1-1")
// const userName = "aghiad"
// const age = 27
// console.log( userName , age)
///////////////////////////////////////////
/* ex2 */
//Exercise 2 (Null vs Undefined):
//  Declare a variable with null (representing an empty value on purpose) and another with undefined (never assigned).
//  Log both values and their types.
// console.log("ex 1-2")
// const city = null
// let weather

// console.log(city, typeof city)
// console.log(weather, typeof weather)
///////////////////////////////////////////
/* ex3 */
//Exercise 3 (The null bug):
//  Write a condition that checks if a variable is null — but since typeof null returns "object",
//  you must check the value directly (e.g., if (x === null)). Test with let data = null.
// console.log("ex 1-3")
// let ex3 = null
// if(ex3 ===null){
//     console.log("The value is null")
// }
///////////////////////////////////////////
/* ex4 */
// Exercise 4 (Boolean conversion) new
// : Write code that shows what Boolean(0), Boolean(1), Boolean(""), Boolean("hello"), Boolean(null), and Boolean(undefined) return.
// console.log("ex 1-4")
// console.log((Boolean(0)))
// console.log((Boolean(1)))
// console.log((Boolean("")))
// console.log((Boolean("hello")))
// console.log(Boolean(null))
// console.log(Boolean(undefined))
///////////////////////////////////////////
/* ex5 */
// Exercise 5 (Type checker function):
//  Write a function describe(value) that returns: • "This is a string" for strings • "This is a number" for numbers • "This is a boolean" for booleans • "This is null" for null • "This is undefined" for undefined • "This is an array" for arrays • "This is an object" for other objects Test with: describe("hi"), describe(42), describe(null), describe([1,2]), describe({name:"John"}).
// console.log("ex 1-5")
// function descripe (value){
//      if (value === null) {
//         return "This is null" 
//     }

//     if ( Array.isArray(value)) {
//         return "This is an array"
//     }

//     if (typeof value === "string") {
//         return "This is a string"
//     }

//     if (typeof value === "number") {
//         return "This is a number"
//     }

//     if (typeof value === "boolean") {
//         return "This is a boolean"
//     }

//     if (typeof value === "undefined") {
//         return "This is undefined"
//     }

//     if (typeof value === "object") {
//         return "This is an object"
//     }
// }
//     console.log(descripe(0))
//     console.log(descripe(true))
//     console.log(descripe({obj:2}))
//     console.log(descripe([8,7]))
//     console.log(descripe())
//     console.log(descripe("name"))
//     console.log(descripe(null))
    
    ///////////////////////////////////////////
/* ex 1 */
// Variables (7 exercises) Exercise 1 (let reassignment):
//  Create a let variable score starting at 0. Increment it by 10, then by 25, then by 5. Log the value after each change.
// console.log("ex 2-1")
// let score =0
// console.log(score +=10)
// console.log(score +=25)
// console.log(score +=5)
//////////////////////////////////////////////////
/* ex 2 */
///Exercise 2 (const object trap):
//  Create a const variable user = { name: "Anna", age: 25 }.
//  Change user.age to 26. Then try to reassign the whole user to a new object { name: "Bob", age: 30 }. Catch the error and log "Cannot reassign const".
// console.log("ex 2-2")

// const user = {
//     name : "Anna" ,
//     age : 25
// }
// user.age = 26

// console.log(user)

// try{
// const user ={
//     name: "maha",
//     age:23
// }}
// catch(error){
//     console.log("Cannot reassign const")
// }
//////////////////////////////////////////////////
/* ex 2 */
//Exercise 3 (var hoisting puzzle): Write this exact code and explain the output:
// console.log(a);
// var a = 10;
// console.log(a);
// console.log("ex 2-3")
// console.log("First output is undefined because var is hoisted without initialization , then a becomes 10")
//////////////////////////////////////////////////
/* ex 2 */
// console.log("ex 2-4")
// Exercise 4 (TDZ demonstration): Write this code and explain the error:
// console.log(b);
// let b = 20;
// console.log("The code throws a ReferenceError because let is hoisted but stays in the Temporal Dead Zone until it is initialized,
//  so it cannot be accessed before its declaration.")
//////////////////////////////////////////////////
/* ex 2 */
// Exercise 5 (Block scope battle):
//  Write a block { let x = 5; var y = 10; }. Try to log x and y outside the block. Which one works? Why?
// console.log("ex 2-5")
// { let x = 5; var y = 10; }
// console.log(y)
// console.log (x)
// console.log("let is block scoped, so it cannot be accessed outside the block ,
// var is not block scoped, so it becomes accessible outside the block")
//////////////////////////////////////////////////
/* ex 2 */
// Exercise 6 (Pre vs post increment): Write code that demonstrates the difference between:
// let a = 5;
// let b = a++;
// let c = ++a; Log a, b, and c and explain each value.
// console.log("ex 2-6")
// let a = 5;
// let b = a++;
// let c = ++a;
// console.log(a)
// console.log(b)
// console.log(c)
// console.log("in the first line was a = 5 then in the second line we make a post increment so b=5 but a becomes 6 cause of a++, then in third variable we make pre increment which means a becomes 7 cause of ++a and c = 7")

//////////////////////////////////////////////////
// Concatenation (7 exercises)
/* ex 3 */ 
// Exercise 1 (Basic + operator): Combine "JavaScript" and "is fun" with a space in between using the + operator.

// console.log("ex 3-1")
// console.log("JavaScript"+ " "+"is fun")
/////////////////////////////////////////////////
/* ex 3 */
// Exercise 2 (Template literal greeting):
//  Create variables firstName = "Sarah", lastName = "Chen", city = "New York". Use template literals to create: "Sarah Chen lives in New York"
// console.log("ex 3-2")
// const firstName = "Aghiad"
// const lastName = "Habib"
// const city = "Damascus"
// console.log(firstName+ " " + lastName + " " + "lives in " + city)
/////////////////////////////////////////////////
/* ex 3 */
// Exercise 3 (Number + string trap):
//  Write code that logs the result of: 
// • 5 + 5 
// • "5" + 5 
// • 5 + "5" 
// • "5" + "5"
//  Write a comment explaining each result.
// console.log("ex 3-3")
// console.log(5+5)
// number plus number the result is number
// console.log("5"+5)
/// string plus number that will be concatenation so the result is 55
// console.log(5+"5")
//// number + string = concatenation  55
// console.log("5"+"5")
//// string + string = concatenation 55
/////////////////////////////////////////////////
/* ex 3 */
// Exercise 4 (Order matters): Predict then verify: 
// • 1 + 2 + "3" 
// • "1" + 2 + 3 
// • 1 + "2" + 3
// console.log("ex 3-4")
// console.log(1 + 2 + "3") 
/// 33
// console.log("1" + 2 + 3)
/// 123
// console.log(1 + "2" + 3)
// 123
/////////////////////////////////////////////////
/* ex 3 */
// Exercise 5 (Shopping receipt): 
// Given item = "Coffee", price = 4.5, quantity = 2, tax = 0.08. Use template literals to create: text
// Item: Coffee
// Quantity: 2
// Subtotal: $9
// Tax: $0.72
// Total: $9.72
// console.log("ex 3-5")
// const item = "Coffee"
// const price = 4.5
// const quantity = 2
// const tax = 0.08

// const subtotal = price * quantity
// const taxAmount = subtotal * tax
// const total = subtotal + taxAmount

// console.log(`
// Item: ${item}
// Quantity: ${quantity}
// Subtotal: $${subtotal}
// Tax: $${taxAmount}
// Total: $${total}
// `)

/////////////////////////////////////////////////
/* ex 3 */
// Exercise 6 (Fix the missing space): Fix this broken code:
// let street = "123 Main";
// let city = "Boston";
// let address = street + "," + city;
// console.log(address); // Currently "123 Main,Boston" - should be "123 Main, Boston"
// console.log("ex 3-6")
// let street = "123 Main";
// let city = "Boston";
// let address = street + ","+ " " + city;
// console.log(address);
/////////////////////////////////////////////////
// Conditions (7 exercises)
/* ex 4 */
// Exercise 1 (Positive/Negative/Zero):
//  Write code that checks a number and prints "positive", "negative", or "zero".
// console.log("ex 4-1")
// const x = (a) =>{
//   if (a>0) {
//     console.log("positivie")
// }else if(a=0){
//     console.log("Zero")
// }else{
//     console.log("negative")
// }}
// x(-20)
/////////////////////////////////////////////////
/* ex 4 */
// Exercise 2 (Ternary for discount):
//  Use ternary to assign a message variable: if isPremium is true, message is "20% off", else "5% off".
// console.log("ex 4-2")
// const isPrimum =true
// const message =isPrimum ? "20% off" : "5% off"
// console.log(message)
/////////////////////////////////////////////////
/* ex 4 */
// Exercise 3 (Leap year checker):
//  Write a condition that checks if a year is a leap year (divisible by 4, but not by 100 unless also by 400). 
// Test with 2020, 2021, 1900, 2000.
// console.log("ex 4-3")
// function leapyear(year){
//     if((year %4==0 && year%100!==0 )|| (year %400==0)){
//         console.log(year + " is a leap year")
//     } else {
//         console.log(year + " is not a leap year")
//     }
// }
// leapyear(2021)
// leapyear(2020)
// leapyear(1990)
// leapyear(2000)
/////////////////////////////////////////////////
/* ex 4 */
// Exercise 4 (Login system): Write an if/else chain that checks: • If username is "admin" AND password is "1234" → "Welcome admin" •
//  Else if username is "guest" AND password is "guest" → "Welcome guest" • Else → "Access denied"
// console.log("ex 4-4")
// function login(userName,password){
//     if(userName=="admin" && password==1234){
//         console.log("welcome admin")
//     }else if(userName=="guest"&& password=="guest"){
//         console.log("welcome guest")
//     }
//     else{
//         console.log("Access Denied")
//     }
// }
// login("admin" , 1234)
/////////////////////////////////////////////////
/* ex 4 */
// Exercise 5 (Nested ternary for grades): Rewrite this as a nested ternary:
// let grade;
// if (score >= 90) grade = "A";
// else if (score >= 80) grade = "B";
// else if (score >= 70) grade = "C";
// else if (score >= 60) grade = "D";
// else grade = "F";
// console.log("ex 4-5")
// let score = 85

// let grade = 
//         score >= 90 ? "A":
//         score >= 80 ? "B":
//         score >= 70 ? "C":
//         score >= 60 ? "D":
//         "F"
//         console.log(grade)
/////////////////////////////////////////////////
/* ex 4 */
// Exercise 6 (Short-circuit default):
//  Write code that uses || to set a variable username to the value of inputName if it exists, otherwise "Anonymous". Test with inputName = "" and inputName = "John".
// console.log("ex 4-6")
// let inputName = ""

// let username = inputName || "Anonymous"

// console.log(username) 
// let inputName = "John"

// let username = inputName || "Anonymous"

// console.log(username)
/////////////////////////////////////////////////
/* ex 4 */
// Exercise 7 (Range validator):
//  Write a condition that checks if a number is between 1 and 100 (inclusive). If yes, print "Valid". If below 1, print "Too low". If above 100, print "Too high".
// console.log("ex 4-7")
// function Range(num){
//     num >=1&&num<=100 ? console.log("valid") :
//     num < 1 ?  console.log("Too Low"):
//     console.log("Too High")
    
// }
// Range(0)
/////////////////////////////////////////////////
// Switch Statement (7 exercises)
/* ex 5 */
// Exercise 1 (Weekday/weekend):
//  Write a switch for dayNumber (1–7) that prints "Weekday" for 1–5 and "Weekend" for 6–7. Use fall-through to group cases.
// console.log("ex 5-1")
// function days(day) {

//     switch (day) {

//         case 1:
//         case 2:
//         case 3:
//         case 4:
//         case 5:
//             console.log("Weekday")
//             break;

//         case 6:
//         case 7:
//             console.log("Weekend")
//             break;

//         default:
//             console.log("Invalid day")
//     }
// }

// days(6)
/////////////////////////////////////////////////
/* ex 5 */
// Exercise 2 (Simple calculator):
//  Write a switch that takes operator (+, -, *, /) and two numbers, then logs the result. Test with 10 + 5.
// console.log("ex 5-2")
// function Calculator(operator,num1,num2){
//     switch(operator){
//         case "+":
//             console.log(num1+num2)
    
//     break;
//       case "-":
//             console.log(num1-num2)
//     break;
//     case "*":
//             console.log(num1*num2)
//     break;
//     case "/":
//             console.log(num1/num2)
//     break;
//     }

// }
// Calculator("+",10,5)
/////////////////////////////////////////////////
/* ex 5 */
// Exercise 3 (Month to season): Write a switch for month (1–12) that prints:
//  • Winter: 12, 1, 2 
// • Spring: 3, 4, 5 
// • Summer: 6, 7, 8 
// • Fall: 9, 10, 11 
// Use fall-through to group months.
// console.log("ex 5-3")
//  function months(month){
//     switch(month){
//         case 1:
//         case 2:
//         case 12:
//             console.log("Winter")
    
//     break;
//       case 3:
//         case 4:
//         case 5:
//             console.log("Spring")
//     break;
//     case 6:
//         case 7:
//         case 8:
//             console.log("Summer")
//     break;
//     default:
//         console.log("Fall")
//     }

// }
//  months(2)
/////////////////////////////////////////////////
/* ex 5 */
// Exercise 4 (HTTP status codes):
//  Write a switch for statusCode: 
// • 200 → "OK" • 404 → "Not Found" 
// • 500 → "Server Error" 
// • default → "Unknown status"
// console.log("ex 5-4")
// function Status(statusCode){
//     switch (statusCode) {
//         case 200:
//             console.log('OK')
//             break;
//     case 404:
//     console.log("Not Found")
//     break;
//     case 500:
//         console.log("Server Error")
//         break;
        
//         default:
//             console.log("Unknown status")
        
//     }
// }
// Status(500)
/////////////////////////////////////////////////
/* ex 5 */
// Exercise 5 (Fall-through demonstration):
//  Write a switch for level (1–3) where: 
// • Level 1: "Basic" 
// • Level 2: "Intermediate" (and also includes Basic features) 
// • Level 3: "Advanced" (includes all lower levels)
//  Use fall-through so level 3 also shows "Intermediate" and "Basic".
// console.log("ex 5-5")
// function levels(level) {

//     switch (level) {

//         case 3:
//             console.log("Advanced")

//         case 2:
//             console.log("Intermediate")

//         case 1:
//             console.log("Basic")
//             break

//         default:
//             console.log("Invalid level")
//     }
// }

// levels(3)
/////////////////////////////////////////////////
/* ex 5 */
// Exercise 6 (Switch without break - intentional): Write a switch for a command string ("start", "stop", "pause").
//  In each case, log the action, but purposely omit break for "start" so it also logs "stop". Observe what happens.
// console.log("ex 5-6")
// function command(action) {

//     switch (action) {

//         case "start":
//             console.log("Start command")

//         case "stop":
//             console.log("Stop command")
//             break

//         case "pause":
//             console.log("Pause command")
//             break
//     }
// }

// command("start")
/////////////////////////////////////////////////
/* ex 5 */
// Exercise 7 (Switch with true expression):
//  Write a switch that uses switch(true) to check score ranges: 
// • score >= 90 → "A" 
// • score >= 80 → "B" 
// • score >= 70 → "C" 
// • score >= 60 → "D" 
// • default → "F" 
// Test with score = 85.
// console.log("ex 5-7")

// let score = 85

// switch (true) {

//     case score >= 90:
//         console.log("A")
//         break

//     case score >= 80:
//         console.log("B")
//         break

//     case score >= 70:
//         console.log("C")
//         break

//     case score >= 60:
//         console.log("D")
//         break

//     default:
//         console.log("F")
// }
/////////////////////////////////////////////////
// Loops (7 exercises)
/* ex 6 */
// Exercise 1 (Countdown):
//  Write a for loop that counts backward from 10 to 1 and logs each number. Then log "Blast off!".
// console.log("ex 6-1")
// for(let i=10; i>=1 ; i--){
//     console.log(i)
// }console.log("Blast off!")
/////////////////////////////////////////////////
/* ex 6 */
// Exercise 2 (Sum of numbers):
//  Use a while loop to calculate the sum of all numbers from 1 to 50. Log the result.
// console.log("ex 6-2")
// let x =1
// let sum =0
// while (x<=50) {
//     sum = sum +x
//     x++
// }
// console.log(sum)
/////////////////////////////////////////////////

/* ex 6 */
// Exercise 3 (Multiplication table):
//  Write a for loop that prints the multiplication table for 7 (7×1=7, 7×2=14, ..., 7×12=84).
// console.log("ex 6-3")
// for(let i = 1; i <= 10; i++){
//     console.log(`7 × ${i} = ${7 * i}`)
// }
/////////////////////////////////////////////////
/* ex 6 */
// Exercise 4 (Find first even):
//  Given an array [3, 7, 9, 12, 15, 18], use a for loop with break to find and log the first even number.
// console.log("ex 6-4")
// let array = [3, 7, 9, 12, 15, 18]
// for (let i=0 ; i<array.length ; i++){
//     if(array[i]%2==0){
//         console.log(array[i])
//         break
//     }
// }
/////////////////////////////////////////////////
/* ex 6 */
// Exercise 5 (Skip vowels):
//  Given a string "hello world", use a for loop to log each character, but use continue to skip vowels (a, e, i, o, u).
// console.log("ex 6-5")
// let string = "hello world"
// let vowels = "aioye"
// for(let i = 0; i < string.length; i++){

//     if(vowels.includes(string[i])){
//         continue
//     }

//     console.log(string[i])
// }
/////////////////////////////////////////////////
/* ex 6 */
// Exercise 6 (Triangle pattern): Use nested loops to print: text
// *
// **
// ***
// ****
// *****
// console.log("ex 6-6")
// for(let i = 1; i <= 5; i++){

//     let stars = ""

//     for(let j = 1; j <= i; j++){
//         stars += "*"
//     }

//     console.log(stars)
// }
/////////////////////////////////////////////////
/* ex 6 */
// Exercise 7 (Do-while user prompt simulator):
//  Simulate a prompt that asks the user to guess a number.
//  Use a do-while loop with a variable guess = 3 (simulating user input). Keep looping while guess !== 7.
//  Change the guess after 2 iterations to 7 so the loop exits.
// console.log("ex 6-7")
// let guess = 3
// let count = 0

// do {

//     console.log("Guess:", guess)

//     count++

//     if(count === 2){
//         guess = 7
//     }

// } while(guess !== 7)

// console.log("Correct guess!")
/////////////////////////////////////////////////
// Functions & Spread Operator (7 exercises)
/* ex 7 */
// Exercise 1 (Basic function with return):
//  Write a function multiply(a, b) that returns the product. Call it with 4 and 5, then log the result.
// console.log("ex 7-1")
// function multiply(a, b){
//     return a * b
// }

// let result = multiply(4, 5)

// console.log(result)
/////////////////////////////////////////////////
/* ex 7 */
// Exercise 2 (Arrow function with default parameters):
//  Write an arrow function greet(name = "Guest") that returns "Hello, name!". Test with "Maria" and with no argument.
// console.log("ex 7-2")
// const greet = (name = "Guest") => {
//     return `Hello, ${name}!`
// }

// console.log(greet("Maria"))
// console.log(greet())
/////////////////////////////////////////////////
/* ex 7 */
// Exercise 3 (Rest parameter sum):
//  Write a function product(...numbers) that multiplies all arguments and returns the result. Test with product(2,3,4) and product(5,10).
// console.log("ex 7-3")
// function product(...numbers){

//     let result = 1

//     for(let i = 0; i < numbers.length; i++){
//         result *= numbers[i]
//     }

//     return result
// }

// console.log(product(2,3,4))
// console.log(product(5,10))
/////////////////////////////////////////////////
/* ex 7 */
// Exercise 4 (Spread for array merge):
//  Write code that merges arr1 = [1, 2, 3] and arr2 = [4, 5, 6] into one array using spread. Then log the merged array.
// console.log("ex 7-4")
// let arr1 = [1, 2, 3]
// let arr2 = [4, 5, 6]

// let merged = [...arr1, ...arr2]

// console.log(merged)
/////////////////////////////////////////////////
/* ex 7 */
// Exercise 5 (Spread for max value):
//  Given numbers = [45, 12, 78, 34, 89, 23], use spread with Math.max() to find and log the largest number.
// console.log("ex 7-5")
// let numbers = [45, 12, 78, 34, 89, 23]

// let maxNumber = Math.max(...numbers)

// console.log(maxNumber)

/////////////////////////////////////////////////
/* ex 7 */
// Exercise 6 (Rest with multiple parameters): Write a function sendMessage(greeting, ...recipients) that returns an array of strings like:
// Example: sendMessage("Hi", "Anna", "Bob", "Charlie")
// Returns: ["Hi Anna", "Hi Bob", "Hi Charlie"]
// console.log("ex 7-6")
// function sendMessage(greeting, ...recipients){

//     let messages = []
//     for(let i = 0; i < recipients.length; i++){
//         messages.push(`${greeting} ${recipients[i]}`)
//     }
//     return messages
   
// }
// console.log(sendMessage("Hi", "Anna", "Bob", "Charlie"))
/////////////////////////////////////////////////
/* ex 7 */
// Exercise 7 (Spread for object merge with override):
// Create defaultSettings = { theme: "dark", fontSize: 14, notifications: true }.
//  Create userSettings = { fontSize: 18, language: "en" }. Use spread to merge them (user settings override defaults). 
// Log the final object.
// console.log("ex 7-7")
// let defaultSettings = {
//     theme: "dark",
//     fontSize: 14,
//     notifications: true
// }

// let userSettings = {
//     fontSize: 18,
//     language: "en"
// }

// let finalSettings = {
//     ...defaultSettings,
//     ...userSettings
// }
// console.log(finalSettings)
//IST MCQ//Answer-> A function passed as an argument to another function (B part).//2nd MCQ
//Answer-> print passes the function, while print() executes it immediately (C part).
//3rd MCQ
//Answer-> printNumber is passed as a callback
//4th MCQ
//Answer-> greet(print)
//5th Mcq -> B part
//6th Mcq -> B part
//7th MCQ-> C part
//8th MCQ-> C part
//9th MCQ-> B part
//10th MCQ-> B part
//11th MCQ-> C part
//12 MCQ-> b part
//13 MCQ-> b part
//14 MCQ-> b part
//15 MCQ-> b part
//16 MCQ-> b part
//17 MCQ-> c part
//18 MCQ-> c part
//19 MCQ-> b part
//20 MCQ-> c part

//code-1
function showMessage(callback){
    callback()
}
showMessage( () => console.log("Hello, I am learning Callback"));

//code-2
function calculate(num1, num2, callback){
    return callback(num1, num2);
}
function subtract(a,b){
    return a-b;
}
// test with anonymous function
const addresult =  calculate(10,5, (a, b) => a+b);
console.log(addresult);

const multiplyResult = calculate(10, 5, (a, b) => a * b);
console.log(multiplyResult);

const subtractResult = calculate(10, 5, subtract);
console.log(subtractResult); 

//code-3
function checkNumber(number, callback) {
  return callback(number);
}
const result1 = checkNumber(8, (num) => num % 2 === 0);
console.log(result1);

//code-4
const getStudentName = () => "Raju";
console.log(getStudentName()); 

const addNumbers = (a, b) => a + b;
console.log(addNumbers(12, 8)); 

const isGreaterThan50 = (num) => num > 50;
console.log(isGreaterThan50(65));  

const createStudentObject = (name, age) => ({ name: name, age: age });
console.log(createStudentObject("Amit", 21));

const printWelcome = (name) => console.log(`Welcome, ${name}!`);
printWelcome("Raju"); 

    








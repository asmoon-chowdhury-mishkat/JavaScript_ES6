function greet(name = "Visitor!") {
    return "hello, " + name;
}
// console.log(greet());
// console.log(greet("Mishkat"));
// console.log(greet("Abul Mansur"));

function restaurant(name = "Kacci Bai") {
    return "Tehari is most tasty at " + name;
}
// console.log(restaurant("Tasty Treat."));
// console.log(restaurant("Mejjan Haile Ayuun."));
// console.log(restaurant());

let quoteText = `Hello, students. He is your new techer "Ahmed Nijam". He often called as 'Pattu Sir!'`;
// console.log(quoteText);
const fName = 'Alif';
const lName = 'Laila';
let welcome = `Welcome ${fName} ${lName} in our new home`;

// console.log(welcome);

let costomerName = "Habib Cowdhury";
let price = 330;
let quantity = 3;
let text = `Hello, ${costomerName}. Your bill is ${price * quantity}`;
// console.log(text);

function admissionConfirmationMail(name, amount) {
    let message = `Hello, ${name || "student"},
    Your payment is successful.
    Your paid amount is ${amount}`;
    return message;
}
// console.log(admissionConfirmationMail("", 21500));

// Problem.....
// let header = "Templete Html";
// let tags = ['JavaScript', 'React', 'TypeScript'];
// let html = `<h3>${header}</h3><ul>`;
// for (let x of tags) {
//     html+=`<li>${x}<li>`;
// }
// html += `</ul>`;
// console.log(html);

const num1 = [1, 2, 3];
const num2 = [4, 5, 6];
const numCombined = [...num1, ...num2];
// console.log(numCombined);

// Problem....
let num3 = [7, 8, 9, 10, 11, 12, 13, 14, 15];
const [one, two, three, ...rest] = num3;
// console.log([...rest]);

let numbers = [10, 20, 30, 40, 50];
// console.log("Numbers are ", ...numbers);

let minNum = Math.min(...numbers);
// console.log("Minimum number is ", minNum);

let maxNum = Math.max(...numbers);
// console.log("Maximum number is ", maxNum);

let numbers1 = [...numbers, 60, 70, 80];
// console.log(...numbers1);

numbers.push(90, 100, 110);
// console.log(numbers);
// console.log(numbers1);
// console.log(...numbers);

let officerInfo = {
    name: 'Ahmed Awaal',
    age: 24,
    designation: 'Senior Lead Instructor'
}
let additionalInfo = { ...officerInfo, salary: 65000 }
// console.log(officerInfo);
// console.log(additionalInfo);

function sumOfMoney(a, b, c, ...restNumbers) {
    // console.log("this is rest

    let sum = 0;
    for (let numbers of restNumbers) {
        sum += numbers;
    }
    return a + b + c + sum;

}
// console.log(sumOfMoney(100, 200, 300, 400, 500, 600));
// console.log(sumOfMoney(100));

function numMultiply(multiplier, ...productElement) {
    let total = 0;
    for (let element of productElement) {
        total += multiplier * element;
    }
    return total;
}
// console.log(numMultiply(2, 15, 25, 42));

let sayGreet = personName => `Hello ${personName}, Good morning`;
// console.log(sayGreet('Mahmud'));

const calculationOfMath = (a, b) => {
    let sum = a + b;
    let multiply = sum * 2;
    return multiply;
}
// console.log(calculationOfMath(100, 100));

let goodbye = () => "Good Bye!";
// console.log(goodbye());


const student = {
    name: "Uthso",
    age: 26,
    showName: function () {
        // console.log(this);
        return `Name: ${this.name}. Age: ${this.age}`
    },
    showAge: () => {
        // console.log(this);
        return `Age: ${this.age}`
    }
}

// console.log(student.showName());
// console.log(student.showAge());

const materials = ['Hydrogen', 'Helium', 'Lithium', 'Beryllium'];

// console.log(materials.map(material => material.length));

function sum(a, b) {
    return sum = a + b;
}
// console.log(sum(10, 10));

// arrow function==>
const addition = (a, b) => {
    let sum = a + b;
    return sum;
}
// console.log(addition(10, 10));

const addition1 = (a, b) => a + b;
// console.log(addition1(10, 10));

let numbers2 = [10, 20, 30, 40, 50, 60, 70];
// let [ten, twenty, ...seventy] =numbers2;
let [ten, twenty, , , , , seventy] = numbers2;
// console.log(seventy);
// console.log(ten, twenty, ...seventy);
// console.log([ten, twenty, seventy]);


const student1 = {
    name: 'Mishkat Qaderi',
    age: 22,
    school: 'CGHS',
    marks: {
        physics: 30,
        math: 98,
        bangla: 55
    }
};
const { age, name: fullName, marks: { physics: myPhysics, bangla: myBadLuck } } = student1;
// console.log(age, fullName, myBadLuck, myPhysics);

const user = {
    name: 'Joy Bangabondhu',
    age: 106,
    bio: 'leader of Bangladesh'
};
const keys = Object.keys(user);
const values = Object.values(user);
const entries = Object.entries(user);
// console.log(entries); 
// console.log(values);
// console.log(keys);
for (let element of entries) {
    const [key, value] = element;
    // console.log(key, value);
}
// delete user.age;
// delete user.name;
// console.log(user)

const bankAccount = {
    accountName: "Mishkat Chowdhury",
    accountNum: 10004968737,
    balance: 70000,
    bankName: "Dutch-Bangla Bank"
}

let sealSome = Object.seal(bankAccount);
delete bankAccount.bankName; // cannot delete due to seal method upper it,
bankAccount.nomineeName = "Trump"; // cannot add due to seal method,
bankAccount.balance = 500; //edit can be possible of any property
// console.log(bankAccount);

// freeze --> edit, add, delete is not possible.
const nidReg = {
    applicantsName: "Dhuku Mia",
    age: 23,
    permenantAddress: "Fatehabad, Hathazari, Chittagong",
    bloodGroup: "O+"
}

let freezeThat = Object.freeze(nidReg);
nidReg.applicantsName = "Dhuku Sharif Mia"; // cannot edit due to freeze method
delete nidReg.age; // cannot delete due to freeze method
// console.log(nidReg);

//Data type:--------------------------------------------------------
//  1) Primitive Data type: string, number, boolean, null, undefined
let name1 = "Mishkat";
let name2 = name1;
let boyoshAge = 21;
let isMarried = false;
let salary = undefined;
let uniResultAche = null;
name1 = "Shundor ali";
// console.log(name2);
// console.log(typeof name1, typeof name2, typeof boyoshAge, typeof isMarried, typeof salary, typeof uniResultAche);

//Non-primitive data type: object, array, function,
let objStudent = {
    name: "Donald Trump"
}
let objStudent2 = { ...objStudent };
objStudent.age = 76;
// console.log(objStudent2)

let arrOfNum = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
let arrOfNum2 = [...arrOfNum];
arrOfNum.push(10);
// console.log(arrOfNum2);

let add = (a, b) => (a + b);
// console.log(typeof arrOfNum, typeof add, typeof objStudent);

// Truthy & Falsy :------------------------------------------------ 
if (0) {
    // console.log(0)
} else {
    // console.log("0 is falsy value, so it do no enters if block.")
}
if (false) {
    // console.log(false);
} else {
    // console.log("false is a falsy value, so it do no enters if block.")
}
if (NaN) {
    // console.log(NaN);
} else {
    // console.log("NaN is falsy value, so it do no enters if block.")
}
if (undefined) {
    // console.log(undefined);   
}
if (null) {
    // console.log(null);

}

function myFunctionScope() {
    countryName = "Bangladesh";
}
myFunctionScope();
// console.log(countryName);

// JS Closure-------------------------------------------------------
// Initiate counter

// Function to increment counter
function closureTopic() {
    let increment = 0;
    return function kichuIncrement() {
        increment++;
        return increment;
    }
}
let increment = closureTopic();
// console.log(increment());
// console.log(increment());
// console.log(increment());

function cashRegister() {
    let amountToPAy = 0;
    return function (payableamount) {
        amountToPAy += payableamount;
        return amountToPAy;
    };
}
let coffeeShopBill = cashRegister();
let restaurantBill = cashRegister();
let hotelBookingBill = cashRegister();

// console.log("Coffee Shop: ", coffeeShopBill(250));
// console.log("Restaurant Bill: ", restaurantBill(760));
// console.log("Coffee Shop: ", coffeeShopBill(300));
// console.log("Restaurant Bill: ", restaurantBill(530));
// console.log("Hotel Bill: ", hotelBookingBill(3500));
// console.log("Hotel Bill: ", hotelBookingBill(3500));
// console.log("Hotel Bill: ", hotelBookingBill(3500));

function Javacript() {
    let name = "JavaScript";
    function displayName() {
        console.log(name);

    }
    displayName();
}
// Javacript();



function auction() {
    let playerPriceInDollar = 0;
    return function (auctionPrice) {
        playerPriceInDollar += auctionPrice;
        return playerPriceInDollar;
    }
}
let playerOne = auction();
let playerTwo = auction();

// console.log(playerOne(10000));
// console.log(playerOne(10000));

// console.log(playerTwo(15000));
// console.log(playerTwo(15000));
// The counter should now be 3
function showMessage() {
    console.log("Button clicked!");
}

//Call Back function ----------------------------------------------
function registerInformation(callbackfunction) {
    // console.log("User is registering, need more data!");

    return callbackfunction();
}
function userBasicInfo() {
    let user = {
        name: "Hasmat Ali",
        age: 45,
        address: "Pilkana, Dhaka, Bangladesh."
    }
    return user;
    // console.log(student);
}
function academicInfo() {
    let student = {
        SSC: "GPA 5.00",
        HSC: "GPA 4.68",
        BSc: "CGPA 3.88"
    }
    return student;
}
// console.log(registerInformation(userBasicInfo));
// console.log(registerInformation(academicInfo));

function calculator(a, b, callBack) {
    let sum = a + b;
    return callBack(sum);
}
function displayResult(result) {
    // console.log(result);
    return result;
}
// console.log(calculator(20, 4, displayResult));

function greetUser(greet, user) {
    return greet(user);
    // console.log(greet);
}
function greet(user) {
    return "Welcome, " + user;
}

// console.log(greetUser(greet, "Rahim"));

function evenOddCheck(evenOrOdd, a) {

    return evenOrOdd(a);
}
function evenOrOdd(a) {
    if (a % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
// console.log(evenOddCheck(evenOrOdd, 15));
// console.log(evenOddCheck(evenOrOdd, -7));
// console.log(evenOddCheck(evenOrOdd, 0));

//PASS BY VALUE & PASS BY REFERENCE---------------------------------------------

let obj = {
    userName: "Ali Khan Bardi",
    age: 56
}
//console.log(obj.userName); // before reference in function.

function passByRefer(o) {
    o.userName = "Nawab Siraj-Ud-Doulah";
    // console.log(o.userName)
}
passByRefer(obj);
// console.log(obj.userName); // after reference in function.

let nameOfUser = "Sultan Salauddin Ayyubi"
let ageOfUser = 56;
// console.log(nameOfUser, ageOfUser); // before copy of value in functon.

function passByValue(rulerName, userAge) {
    rulerName = "ALi Mahmud Khan";
    userAge = 55;
    // console.log(rulerName, userAge);
}
passByValue(nameOfUser, ageOfUser);
// console.log(nameOfUser, ageOfUser); // after copy of value in function ,and didn't change the main value.

let digit = 88;
let digitCopy = digit;
digit = 90;
// console.log(digitCopy);
// console.log(digitCopy);

// Pre-increment and decrement & Post-increment and decrement
let a = 10;
let b = ++a;
// console.log(a);
// console.log(b);

let c = 5;
let d = c++;
// console.log(c);
// console.log(d);

let e = 15;
// console.log(e--);
// console.log(e);

let f = 20;
// console.log(--f);
// console.log(f);

// Slice and Reduce method
let fruits = ['Apple', 'Mango', 'Banana', 'Orange', 'Grape'];
let slicedFruits = fruits.slice(1, 3);
// console.log(slicedFruits);

//quest : accumelator
let number = [10, 20, 30, 40, 50];
const sumReduce = number.reduce((accumelator, element) => {
    // console.log(`Accumulator--> ${accumelator}, Element--> ${element}` );
    return accumelator + element;
}, 0)
// console.log(sumReduce);

// array sort() method,,,

const flavour = ["Vanilla", "Strawberry", "Chocolate", "Pineapple", "Jelly"]; 
const fruitsName = ["Cherry", "Berry", "Dragon fruit", "Apple", "Elephant apple"];
const sorting = flavour.sort();
// console.log(sorting);
// console.log(fruitsName.sort());

const nums = [12, 34, 56, 76, 4, 35, 89, 23];
// console.log(nums.sort((a, b) => a - b));
// console.log(nums) // Array is referencial data type. so as sort() method will change the original array.

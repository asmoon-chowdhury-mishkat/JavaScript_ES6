/*
  Problem 01: Fix the Scope Bug
  Rewrite using let to fix the output.
*/
let status = "Order Placed";
for (let i = 1; i <= 3; i++) {
  let status = "Processing item" + i;
  // console.log(status);
}
// console.log("final status-->", status);
/*
  Problem 02: Receipt Generator (Template Strings)
  Build a receipt generator using template strings — take item name,
  price, qty as input, output formatted multiline receipt.

  Example: Input ("Pen", 20, 3) -> Output "Pen x3 = 60 Taka"
*/
const Input = (item, price, qty) => {
  let netPrice = qty * price;
  return `"${item}" x${qty} = ${netPrice} Taka`;
}
// console.log(Input("Pen", 20, 3));
// console.log(Input("Pencil", 10, 5));

/*
  Problem 03: Flexible Total Calculator
  calculateTotal(...prices) using rest params, sums any number of
  prices.

  Example: calculateTotal(0, 100, 200, 300) -> 600
  Example: calculateTotal(10, 100, 200) -> 270   (10 = discount%)
*/
function calculateTotal(discount, ...prices) {

  let totalAmount = prices.reduce((accumulator, element) => {
    return accumulator + element;
  }, 0);
  let discountAmount = (totalAmount * discount) / 100;
  let amountAfterDiscount = totalAmount - discountAmount;
  return amountAfterDiscount
}
// console.log(calculateTotal(0, 100, 200, 300)); // ans: 600
// console.log(calculateTotal(10, 100, 200)); // ans: 270

/*
  Problem 04: Merge & Deduplicate Arrays
  Merge two arrays and remove duplicates using spread + Set.

  Example: [1,2,3] + [2,3,4] -> [1,2,3,4]
*/
let arr1 = [1, 2, 3];
let arr2 = [2, 3, 4];
let mergedArray = [...arr1, ...arr2];
// console.log(mergedArray);
let setArray = Array.from(new Set(mergedArray));
// console.log(setArray);
let setArray1 = new Set();
setArray1.add(2);
setArray1.add(4);
setArray1.add(6);
setArray1.add(8);
setArray1.add(10);
setArray1.add(20);
// console.log([...setArray1]);
// console.log(typeof setArray)

const numbers = [10, 20, 10, 30, 40, 20, 50, 30];
// const removedDuplicateNumbers = Array.from(new Set(numbers));
//alternative ==> using spread method.
const removedDuplicateNumbers = [...new Set(numbers)]
// console.log(removedDuplicateNumbers);
const classA = ["Rahim", "Karim", "Sakib", "Nadia"];
const classB = ["Nadia", "Sakib", "Tanvir", "Mim"];
const mergeStudents = [...classA, ...classB];
const singeleNames = Array.from(new Set(mergeStudents));
// console.log(singeleNames);
//alternative
const mergeStudent = (classA, classB) => {
  let merge = [...classA, ...classB];
  return Array.from(new Set(merge));
};
// console.log(mergeStudent(classA, classB));

/*
  Problem 05: Arrow Function with Default Parameters & Logic
  Write an arrow function that calculates shipping cost based on
  order amount. Free shipping if amount >= 1000, otherwise charge
  a default fee 60 taka.

  Example: calculateShipping(1200) -> "Free Shipping"
  Example: calculateShipping(500) -> "Shipping Fee: 60 Taka"
  Example: calculateShipping(500, 100) -> "Shipping Fee: 100 Taka"
*/
const calculateShipping = (amount, charge = 60) => {
  // if(amount >= 1000) {
  //   return "Free Shipping";
  // } else{
  //   return `Shipping Fee: ${charge} Taka`;
  // }
  //alternative -- ternary operator
  return amount >= 1000 ? "Free Shipping" : `Shipping Fee: ${charge} Taka`;
}
// console.log(calculateShipping(500, 100));
// console.log(calculateShipping(500));
// console.log(calculateShipping(1200));
/*
  Problem 06: Arrow Function with Multiple Conditions
  Write an arrow function that assigns a grade based on marks.
  90+ -> "A+", 80-89 -> "A", 60-79 -> "B", below 60 -> "Fail"
  Rules: if not number -> return invalid

  Example: getGrade(95) -> "A+"
  Example: getGrade(82) -> "A"
  Example: getGrade(45) -> "Fail"
*/
const getGrade = mark => {
  //nested ternary operator used
  return typeof mark != "number" ? "Invalid" : mark >= 90 ? "A+" : mark >= 80 ? "A" : mark >= 60 ? "B+" : "Fail"
}
// console.log(getGrade(56));
// console.log(getGrade(96));
// console.log(getGrade(86));
// console.log(getGrade(76));

/*
  Problem 07: Nested Response Extractor
  Extract specific fields from a nested API-like response object using
  destructuring, with renaming + default value.

  Example: { user: { name: "Rafi", age: 22 } } -> extract name as
  userName, default age = 18 if missing
*/
//object destructure syntax {} = variable
//array destructure syntax [] = variable
const responseExtractor = (obj) => {
  const { user: { name: userName, age = 18 } } = obj;
  // console.log({userName, age});
  return { userName, age }
}
// console.log(responseExtractor({ user: { name: "Rafi", age: 22 } }

/*
  Problem 08: Swap & Rest Extractor
  Swap two variables and extract first/rest elements from an array
  using destructuring, no temp variable.

  Example: [a, b] = [b, a]
  Example: [first, ...rest] = [10,20,30,40] -> first=10, rest=[20,30,40]
*/
let a = 45;
let b = 60;
[a, b] = [b, a];
// console.log([a, b]);
const array1 = [10, 20, 30, 40];
[first, ...rest] = array1;
// console.log(first, rest); 

/*
  Problem 09: Most Expensive Product
  Given an object of product prices, use Object.keys() or Object.entries() + loop to
  find the most expensive product.

  Example: { pen: 20, book: 150, bag: 500 } -> "bag"
*/
const expensiveProduct = products => {
  let keys = Object.keys(products);
  let highest = 0;
  let expensiveProductName = "";
  for (let key of keys) {
    // console.log(key, products[key]);
    if (highest < products[key]) {
      highest = products[key];
      expensiveProductName = key;
    }
    // console.log(highest, expensiveProductName)
  }
  return `"${expensiveProductName}"`;
}
// console.log(expensiveProduct({ pen: 20, book: 150, bag: 500 }));
// console.log(expensiveProduct({ pen: 20, book: 150, bag: 500, bat: 750 }));
// console.log(expensiveProduct({ pen: 20, book: 150, bag: 500, football: 1100 }));
// console.log(expensiveProduct({ pen: 20, book: 150, bag: 500, football: 1100, desktop: 50000 }));

/*
  Problem 10: Safe Nested Access
  Safely access deeply nested optional data using ?. and ?? without
  throwing errors.

  Example: user?.address?.city ?? "City not found" when address is undefined
*/

const user1 = {
  name: "Mishkat",
  address: "Chattogram",
  company: {
    companyName: "Uri Uri Jai",
    salary: 1000
  }
};
const user2 = {
  name: "Mishkat",
  address: "Chattogram",
};
// console.log(user2.company?.companyName?? "not available"); 

/*
  Problem 11: Add Grade to Each Student (Without Changing Original)
  
  You have an array of student objects, each with name and marks.
  Create a NEW array where every student also has a "grade" field,
  based on their marks. The ORIGINAL array must stay exactly the same.

  Grading rule:
    marks >= 90 -> "A+"
    marks >= 80 -> "A"
    marks >= 60 -> "B"
    below 60    -> "Fail"

  Input:
    [
      { name: "Rafi", marks: 85 },
      { name: "Karim", marks: 45 }
    ]

  Output (new array):
    [
      { name: "Rafi", marks: 85, grade: "A" },
      { name: "Karim", marks: 45, grade: "Fail" }
    ]

  Original array must remain untouched (no "grade" field added to it).
*/

const addGrade = (students) => {
  const getGrade = (marks) => {
    return marks >= 90 ? "A+" : marks >= 80 ? "A" : marks >= 60 ? "B" : "Fail";
  };
  const modifiedDataOfStudents = students.map((student) => {
    const { name, marks } = student;
    const newDataWithGrade = { name, marks, grade: getGrade(marks) };
    return newDataWithGrade;
  })
  return modifiedDataOfStudents;
}
const students = [
  { name: "Rafi", marks: 85 },
  { name: "Karim", marks: 45 },
  { name: "Jahid", marks: 95 },
  { name: "Shahid", marks: 75 },
  { name: "Fahim", marks: 65 },
  { name: "Marko", marks: 60 }
]
// console.log(addGrade(students));
// console.log(students); // Original remained unchanged.

/*
  Problem 12: Cart Total Calculator
  
  You have an array of cart items, each with a name, price, and qty
  (quantity). Calculate:
    1. Total number of items in the cart (sum of all qty)
    2. Total cost (sum of price x qty for each item)

  Then print one final message using a template string:
    "Total: X items, Y Taka"

  Input:
    [
      { name: "Pen", price: 100, qty: 1 },
      { name: "Notebook", price: 100, qty: 2 }
    ]

  Output:
    "Total: 3 items, 300 Taka"

  Bonus: if the cart is missing (null/undefined), don't crash —
  print "Total: 0 items, 0 Taka" instead.
*/

const cartCalculator = (products) => {
  let productTotalItems = 0;
  let productTotalPrice = 0;
  for (let product of products) {
    const { price, qty } = product;
    productTotalItems += qty;
    productTotalPrice += price * qty;
  }
  return `Total: ${productTotalItems} items, ${productTotalPrice} Taka`;
}
// console.log(cartCalculator([
//   { name: "Pen", price: 100, qty: 1 },
//   { name: "Notebook", price: 100, qty: 2 }
// ]));
// console.log(cartCalculator([]));

/*
  Problem 13: Bulk Discount Applier
  applyDiscount(prices, rate) — apply a discount % to every price in the
  array and return a NEW array. The ORIGINAL prices array must stay
  exactly the same.

  Input:
    prices = [500, 1000, 250]
    rate   = 10   (10% discount)

  Output:
    [450, 900, 225]

  Original prices array must remain [500, 1000, 250] afterwards.
*/

const applyDiscount = (prices, rate) => {
  const modifiedData = prices.map(individualPrice => {
    return (individualPrice - (individualPrice * rate) / 100);
  })
  return modifiedData;
};
let prices = [500, 1000, 250, 100, 300];
// console.log(applyDiscount(prices, 10));
// console.log(applyDiscount([800, 1500, 200], 15));
// console.log(prices);

/*
  Problem 14: Passing Students Filter
  getPassingStudents(students, threshold) — return only the students
  whose marks are greater than or equal to the given threshold.

  Input:
    students = [
      { name: "Rafi", marks: 75 },
      { name: "Karim", marks: 40 },
      { name: "Utsho", marks: 60 },
    ]
    threshold = 60

  Output:
    [
      { name: "Rafi", marks: 75 },
      { name: "Utsho", marks: 60 },
    ]
*/

const getPassingStudents = (student, threshold) => {
  const filterStudents = student.filter(individualStudent => {
    return individualStudent.marks >= threshold;
  })
  return filterStudents;
}
let student = [
  { name: "Rafi", marks: 75 },
  { name: "Karim", marks: 40 },
  { name: "Utsho", marks: 60 },
]
// console.log(getPassingStudents(student, 60));
// console.log(getPassingStudents([
//   { name: "Kaifi", marks: 45 },
//   { name: "Rashed", marks: 79 },
//   { name: "Tahsin", marks: 67 },
// ], 70)); 

/*
  Problem 15: User Lookup by ID
  findUserById(users, id) — find and return the single user object
  whose id matches. If no user matches,returns "User not found".

  Input:
    users = [
      { id: 1, name: "Rafi" },
      { id: 2, name: "Karim" },
    ]
    id = 2

  Output:
    { id: 2, name: "Karim" }
*/
const findUserById = (users, id) => {
  const lookUpById = users.find((user) => {
    return user.id === id;
  });
  // return lookUpById ? lookUpById  : "User not found"; 
  //or ,
  return lookUpById || "User not found";

}
let users = [
  { id: 1, name: "Rafi" },
  { id: 2, name: "Karim" },
]
// console.log(findUserById(users, 2));
// console.log(findUserById([
//   { id: 11, name: "Rizuq" },
//   { id: 22, name: "Kewi" },
//   { id: 16, name: "Jiyo" },
// ], 11));
// console.log(findUserById(users, 3));

/*
  Problem 16: Shopping Cart Total (reduce)
  getCartTotal(cart) — sum price * qty across every item in the cart
  using reduce().

  Input:
    cart = [
      { name: "Pen", price: 20, qty: 3 },
      { name: "Notebook", price: 50, qty: 2 },
    ]

  Output:
    160   (20*3 + 50*2)
*/

const getCartTotal = (cart) => {
  const totalAmount = cart.reduce((accumulator, element) => {
    return accumulator + (element.price * element.qty);
  }, 0);
  return totalAmount;
}
let cart = [
  { name: "Pen", price: 20, qty: 3 },
  { name: "Notebook", price: 50, qty: 2 },
];

// console.log(getCartTotal(cart));
// console.log(getCartTotal([]));
// console.log(getCartTotal([
//   { name: "Pencil", price: 5, qty: 3 },
//   { name: "Khata", price: 30, qty: 2 },
//   { name: "Calculator", price: 550, qty: 1 },
// ]));

/*
  Problem 17: Filtered Cart Total (Chaining filter -> map -> reduce)
  getExpensiveItemsTotal(cart, minPrice) — from the cart, keep only
  items priced at or above minPrice, then calculate the total cost
  (price * qty) of just those items — all in ONE chained expression.

  Input:
    cart = [
      { name: "Pen", price: 20, qty: 3 },
      { name: "Headphone", price: 800, qty: 1 },
      { name: "Notebook", price: 50, qty: 2 },
      { name: "Watch", price: 1500, qty: 1 },
    ]
    minPrice = 500

  Output:
    2300   (800*1 + 1500*1)

  Build it live, one step at a time (uncomment one block, log, then move on):
    1. filter alone        -> just the expensive items
    2. filter + map        -> price*qty for each expensive item
    3. filter + map + reduce -> single total number
*/

const getExpensiveItemsTotal = (cartList, minPrice) => {
  let totalPriceOfItems = cartList
    .filter(productOfCart => productOfCart.price >= minPrice)
    .map(productOfCart => productOfCart.price * productOfCart.qty)
    .reduce((accumulator, elementValue) => {
      return accumulator + elementValue
    }, 0); // --> Method chaining !!!
  return totalPriceOfItems;
}
let cartList = [
  { name: "Pen", price: 20, qty: 3 },
  { name: "Headphone", price: 800, qty: 1 },
  { name: "Notebook", price: 50, qty: 2 },
  { name: "Watch", price: 1500, qty: 1 },
]
// console.log(getExpensiveItemsTotal(cartList, 500));
// console.log(getExpensiveItemsTotal([], 500));

/*
  Problem 18: Assignment Life (Closures)
  
  Real-life scenario: On Programming Hero, every student gets 3 LIVES. Each time you submit an assignment LATE for 60 marks, you lose 1 life.
  When lives hit 0, you can't submit late assignment for 60 marks. You
  want ONE function that can create a fresh, independent life-counter.

  createLifeCounter() — returns a function. Every time you call that
  returned function (on a late submission), it decreases a PRIVATE
  lives count by 1 and returns the remaining lives. There is NO global
  variable storing lives — it lives only inside the closure.

  Input:
    const rahimLives = createLifeCounter();
    rahimLives(); // late submission
    rahimLives(); // late submission

  Output:
    2
    1

*/

const createLifeCounter = () => {
  let lifes = 3;
  return () => {
    if (lifes > 0) {
      lifes--;
    }
    return lifes;
  }
}
const rahimLives = createLifeCounter();
const LokmanLives = createLifeCounter();
const ALifLives = createLifeCounter();
const ShahinLives = createLifeCounter();
// console.log("Rahim Lifes --> ",rahimLives());
// console.log("Rahim Lifes --> ",rahimLives());
// console.log("Rahim Lifes --> ",rahimLives());
// console.log("Rahim Lifes --> ",rahimLives());
// console.log("Lokman Lifes --> ",LokmanLives());
// console.log("Alif Lifes --> ",ALifLives());
// console.log("Shahin Lifes --> ",ShahinLives());
// console.log("Lokman Lifes --> ",LokmanLives());


//This problem is array sort() method related.
/*
  Problem 19: Custom Sort — Descending Numbers
  sortDescending(nums) — sort an array of numbers from largest to
  smallest, using a comparator callback passed to .sort(). Return a
  NEW array — don't mutate the original nums array.

  Input:
    [1, 10, 2, 25, 3]

  Output:
    [25, 10, 3, 2, 1]
*/
const sortDescending = (nums)=> {
  const numsSpread = [...nums];
  const descendingOrderOfNums = numsSpread.sort((a, b) =>  b-a);
  return descendingOrderOfNums;
}
// let someNumber = [17, 10, 2, 25, 3, 35 , 11, 1];
// console.log(sortDescending([1, 10, 2, 25, 3]));
// console.log(sortDescending(someNumber));
// console.log(someNumber); // Original remain unchanged due to spread operator.

/*
  Problem 20: Custom Sort — Ascending Numbers and finding lowest number of array
  sortAscending(nums) — sort an array of numbers from Smallest to
  largest, using a comparator callback passed to .sort(). Return a
  NEW array — don't mutate the original nums array. at last find the smallest number.

  Input:
    [17, 10, 2, 25, 3, 35 , 11, 1]
    [10, 8, 6, 4, 2, 0]

  Output:
    [1, 2, 3, 10, 11, 17, 25, 35]
*/

const sortAscending = (nums) => {
  const numsSpread = [...nums];
  const ascendingOrderOfNums = numsSpread.sort((a, b)=> a - b);
  console.log("Smallest Numm = ",ascendingOrderOfNums[0]);
  return ascendingOrderOfNums;
} ;
// console.log(sortAscending([17, 10, 2, 25, 3, 35 , 11, 1]));
// console.log(sortAscending([10, 8, 6, 4, 2, 0]));


/*
  Problem 21: Fix the Mutation Bug — Discount Preview
  previewDiscount(cart) — should return a NEW array showing what each
  cart item's price WOULD be after a 10% discount, WITHOUT changing
  the original cart. The buggy version below accidentally mutates the
  original objects because objects/arrays are passed by REFERENCE — writing to item.price inside map() edits the
  very same object the original cart array points to.

  Input:
    cart = [
      { name: "Pen", price: 100 },
      { name: "Bag", price: 500 },
    ]

  Output (new array; original cart price fields unchanged):
    [
      { name: "Pen", price: 90 },
      { name: "Bag", price: 450 },
    ]
*/
// Buggy version (for live demo) — log cart before/after and watch the
// ORIGINAL prices change even though we only meant to "preview".
// ----Buggy code--------
// const previewDiscount = (cart) => {
//   return cart.map((item) => {
//     const {price} = item;
//     item = price - price * 0.1;
//     // [...item];
//     return item;
//   });
// };
// ----Fixed code--------
const cart2 = [
  { name: "Bag", price: 500 },
  { name: "Pen", price: 100 },
]
const previewDiscount = (cart) => {

  return cart.map((item) => {
    const {price} = item;
    return {...item, price: item.price - item.price * 0.1};
  });

};
// console.log(previewDiscount(cart2));
// ------Atlternative Way---------
const previewDiscount1 = (cart) => {

  const discountApply = cart.map(item =>{
    const itemAfterDiscount = {...item, price: item.price - item.price * 0.1};
    return itemAfterDiscount;
  })
  return discountApply;
};
// console.log(previewDiscount(cart2));

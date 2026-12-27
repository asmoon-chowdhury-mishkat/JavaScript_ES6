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
let  arr1 = [1, 2, 3];
let  arr2 = [2, 3, 4];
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
const removedDuplicateNumbers =[...new Set(numbers)]
// console.log(removedDuplicateNumbers);
const classA = ["Rahim", "Karim", "Sakib", "Nadia"];
const classB = ["Nadia", "Sakib", "Tanvir", "Mim"];
const mergeStudents = [...classA, ...classB];
const singeleNames = Array.from(new Set(mergeStudents));
// console.log(singeleNames);
//alternative
const mergeStudent = (classA, classB)=> {
  let merge =[...classA, ...classB];
  return Array.from(new Set(merge));
};
// console.log(mergeStudent(classA, classB));
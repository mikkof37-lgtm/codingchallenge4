// 1
function findSum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
console.log(findSum([1,2,3]));
console.log(findSum([1,3,5]));
console.log(findSum([-1,2,-3]));
console.log(findSum([-2,0,2]));

// 2
function findMinMax(arr) {
  let min = arr[0];
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) min = arr[i];
    if (arr[i] > max) max = arr[i];
  }
  return [min, max];
}
console.log(findMinMax([1,3,5]));
console.log(findMinMax([-1,3,5]));
console.log(findMinMax([-1,-3,-5]));
console.log(findMinMax([-1,-3,10]));

// 3
function countPositives(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) count++;
  }
  arr[arr.length - 1] = count;
  return arr;
}
console.log(countPositives([-1,1,1,1])); 
console.log(countPositives([-1,-5,-5,10]));
console.log(countPositives([1,2,3,2]));

// 4
function valGreaterThanSecond(arr) {
  let secondVal = arr[1];
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > secondVal) {
      console.log(arr[i]);
      sum += arr[i];
    }
  }
  return sum;
}
console.log("Return:", valGreaterThanSecond([1,3,5,6,9,13]));
console.log("Return:", valGreaterThanSecond([1,3,-5,6,-9,13]));
console.log("Return:", valGreaterThanSecond([1,5,3,6,0,19]));
// this is a to string method it changes the array into a string
let numb = [1, 2, 3, 4, 5];
let numb_2 = [6, 7, 8, 9, 10];
let b = numb.toString();
console.log(b);

// this is a join method it joins the array with the given string
let c = numb.join("-");
console.log(c);

// this is a pop method it removes the last element of the array
let d = numb.pop(); // this will return the last element and remove it from the array
console.log(d);
numb.pop(); // this will remove the last element from the array
console.log(numb);

// this is a push method it adds the element to the end of the array
let e = numb.push(6); // this will return the new length of the array
console.log(e);
console.log(numb);

// this is a shift method it removes the first element of the array
let f = numb.shift(); // this will return the first element and remove it from the array
console.log(f);
// numb.shift(); // this will remove the first element from the array

// this is a unshift method it adds the element to the beginning of the array
let g = numb.unshift(9); // this will return the new length of the array
// numb.unshift(9); // this will add the element to the beginning of the array
console.log(g, numb);

// this is a delete operator it removes the element at the given index
delete numb[0];
console.log(numb); // this will remove the first element from the array but will not change the length of the array

// this is a .concat method it concatenates 2 or more arrays
let newNumb = numb.concat(numb_2); // this will return a new array with the elements of both arrays
console.log(newNumb);

// this is a sort method it sorts the array in ascending order
let sortedNumb = newNumb.sort(); // this will return a new array with the elements sorted in ascending order
console.log(sortedNumb);
let sortedNumb_2 = newNumb.sort((a, b) => a - b); // this will return a new array with the elements sorted in ascending order
console.log(sortedNumb_2);

// this is a reverse method it reverses the order of the elements in the array
let reversedNumb = newNumb.reverse(); // this will return a new array with the elements in reverse order
console.log(reversedNumb);
let reversedNumb_2 = newNumb.reverse((a, b) => a - b); // this will return a new array with the elements in reverse order
console.log(reversedNumb_2);

// this is a slice method it returns a new array with the elements from the given start index to the end index
let slicedNumb = newNumb.slice(2, 5); // this will return a new array with the elements from index 2 to index 5 (not inclusive)
console.log(slicedNumb);

// this is a splice method it removes the elements from the array at the given index and returns them
let splicedNumb = newNumb.splice(2, 3); // this will  remove 3 elements from index 2 and return them
console.log(splicedNumb);

// loops with arrays

// this is a forEach loop it loops through the array and executes the given function for each element
newNumb.forEach((element) => {
  console.log(element * element);
});

// this is a from method it creates a new array from the given iterable object
let randomIterable = "hello"; // this will create a new array from the string
Array.from(randomIterable); // this will return a new array with the elements of the string

// this is a higher order array methods

// this is a map method it creates a new array with the results of calling the given functuion on each element of the aarray
newNumb.map((element) => {
  console.log(element * element);
}); // this will return a new array with the elements squared
// diffrence between forEach and map is that forEach does not return a new array but map returns a new array
// also map does not change the original array but forEach can change the original array
// there are three arrguments like value, index, array

// this is a filter method it creates a new array with all the elements that pass the test implemented by the given function
let filteredNumb = newNumb.filter((element) => {
  return element > 5;
}); // this will return a new array with the elements greater than 5
// also filter does not change the original array and filter method is uded to filter the elements of the array based on a condition

// this is a reduce method it executes a reducer function on each element of the array resulting in a single output value
let reducedNumb = newNumb.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0); // this will return the sum of all the elements in the array
// also reduce does not change the original array and reduce method is used to reduce the array to a single value based on a condition

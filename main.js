function sumArray(arr) {
  return arr.reduce((acc, num) => acc + num, 0);
}

const input = [2, 5, 8, 10];
console.log(sumArray(input));  


// ---------------------------


function countOddEven(arr) {
  let odd = 0, even = 0;
  for (const num of arr) {
    if (num % 2 === 0) {
      even++;
    } else {
      odd++;
    }
  }
  return { odd, even };
}

const input = [1, 2, 3, 4, 5, 6];
const { odd, even } = countOddEven(input);
console.log(`odd:${odd}, even:${even}`);  

// ===========================


function capitalizeWords(str) {
 
  return str
    .split(" ")
    .map(word => {
      if (word.length === 0) return word;  
      const first = word.charAt(0).toUpperCase();
      const rest = word.slice(1);
      return first + rest;
    })
    .join(" ");
}


const input = "hello world from js";
const output = capitalizeWords(input);
console.log(output); 



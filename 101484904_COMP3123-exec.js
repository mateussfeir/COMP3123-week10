// COMP 3123 - Full Stack Development
// Lab 1 Exercises

// Exercise 1
function capitalizeWords(str) {
    return str
      .split(" ")
      .map(word => word[0].toUpperCase() + word.substring(1))
      .join(" ");
  }
  
  let sentence = "the quick brown fox";
  console.log(capitalizeWords(sentence));
  // The Quick Brown Fox
  
  
  // Exercise 2
  function max(a, b, c) {
    return Math.max(a, b, c);
  }
  
  console.log(max(1, 0, 1));     
  console.log(max(0, -10, -20)); 
  console.log(max(1000, 510, 440));
  
  
  // Exercise 3
  function right(str) {
    if (str.length < 3) {
      return str;
    }
    let last = str.slice(-3);
    let first = str.slice(0, str.length - 3);
    return last + first;
  }
  
  console.log(right("Python"));    
  console.log(right("JavaScript"));
  console.log(right("Hi"));
  
  
  // Exercise 4
  function angle_Type(angle) {
    if (angle > 0 && angle < 90) {
      return "Acute angle";
    } else if (angle === 90) {
      return "Right angle";
    } else if (angle > 90 && angle < 180) {
      return "Obtuse angle";
    } else if (angle === 180) {
      return "Straight angle";
    } else {
      return "Invalid angle";
    }
  }
  
  console.log(angle_Type(47));
  console.log(angle_Type(90));
  console.log(angle_Type(145));
  console.log(angle_Type(180));
  
  
  // Exercise 5
  function array_max_sum(arr, k) {
    if (arr.length < k) return null;
  
    let sum = 0;
    for (let i = 0; i < k; i++) {
      sum += arr[i];
    }
  
    let maxSum = sum;
  
    for (let i = k; i < arr.length; i++) {
      sum = sum - arr[i - k] + arr[i];
      if (sum > maxSum) {
        maxSum = sum;
      }
    }
  
    return maxSum;
  }
  
  console.log(array_max_sum([1, 2, 3, 14, 5], 2));
  console.log(array_max_sum([2, 3, 5, 1, 6], 3));
  console.log(array_max_sum([9, 3, 5, 1, 7], 2));
  
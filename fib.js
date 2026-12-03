var fibr = 5;

function fib(num) {
  var a = 0;
  var b = 1;

  for (let i = 0; i < num; i++) {
    let temp = a + b;
    a = b;
    b = temp;
  }

  return a; // Returns 1 when fibr = 1 (the 1st Fibonacci number)
}

console.log(fib(fibr)); // Output: 1

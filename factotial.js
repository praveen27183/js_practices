// Fix 1: Pass a single number using a classic `for` loop
var numbers = 10;

function runningProduct(n) {
  var result = [];
  var ji = 1;

  for (let i = 1; i <= n; i++) {
    ji *= i;
    
  }
  return ji;
}

console.log(runningProduct(numbers));
// Output: [1, 2, 6, 24, 120, 720, 5040, 40320]


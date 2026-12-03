// var number = [1,2, 3, 4, 5, 8]
// function even(num) {
//   var emp = []
//   var emp2 = []
//   for (i = 0; i < num.length; i++) {
//     var ch = num[i]
//     var even = ch % 2

//     if (even == 0) {

//       emp.push(ch)

//     } else {

//       emp2.push(ch)
//     }

//   }console.log("even;", emp)
//   console.log("odd:", emp2) 
//   return even

// }
// // even(number)
// var number = [2, 3, 4, 5, 8]
// function oddeven(num) {
//   var even = []
//   var odd = []
//   for (i = 0; i < num.length; i++) {
//     var ch = num[i]
//     var e = ch % 2
//     if (e == 0) {
//       even.push(ch)
//     }
//     else {
//       odd.push(ch)
//     }
//   } console.log("even;", even)
//   console.log("odd:", odd)
//   return
// }
// oddeven(number)

function checkEvenOdd(num) {
    if (num % 2 === 1) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log(checkEvenOdd(11));
console.log(checkEvenOdd(8));



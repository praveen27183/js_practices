// var num = [1, 3, 7, 9, 2, 2]
// function maxdiff(num) {
//     var result = []
//     for (i = 0; i < num.length; i++) {
//         var e1 = num[i]
//         for (j = i + 1; j <= num.length; j++) {
//             var e2 = num[j]
//             var diff = e2 - e1
//             if (result<diff) {
//                 result=diff
//             }
//         }
//     }
//     return result
// } console.log(maxdiff(num))
var num = [1, 3, 7, 9, 2, 2]

function maxdiff(num) {
    let maxDiff = 0; // Start with a number instead of []
    for (let i = 0; i < num.length; i++) {
        for (let j = i + 1; j < num.length; j++) { // Use < instead of <=
            const diff = num[j] - num[i];
            if (diff > maxDiff) {
                maxDiff = diff;
            }
        }
    }
    return maxDiff;
}

console.log(maxdiff(num)); // Output: 8

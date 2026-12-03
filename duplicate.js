// // var number=[1,4,2,1,7,4,8,6,4,4,1,6,6];
// // function dup(num){
// //     var bv= [...new Set(num)]
// //     return bv.sort().reverse()
// // }
// // console.log(dup(number))
// using built in
var number = [1, 4, 2, 1, 7, 4, 8, 6, 4, 4, 1, 6, 6];
function dup(num) {
    var a = []
    var dup = []
    for (i = 0; i < num.length; i++) {
        if (!a.includes(num[i])) {
            a.push(num[i])
        }
        else {
            dup.push(num[i])
        }
    }
    return dup

} console.log(dup(number))
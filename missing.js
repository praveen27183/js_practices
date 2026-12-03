var number = [1, 3, 4, 5, 7, 8]
var max=Math.max(...number)
function missing(num) {
    var result = []
    for ( var i = 0; i < max; i++) {
        if (!num.includes(i)) {
            result.push(i)
        }
    }
    return result
}
console.log(missing(number))
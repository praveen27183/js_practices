var number = [1, 3, 4, 9, 6]
function max(num) {
    var large = []
    for (i = 0; i < num.length; i++){
        var max = num[i]
    if (max < large) {
            large=max
    }}
    return large
}
console.log(max(number))
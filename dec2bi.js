var n = 10;
function dec(arr) {
    var result = "";
    while (arr > 0) {
        result = arr % 2+result;
        arr =Math.floor(arr / 2);
    }
    return result;
}
console.log(dec(n))
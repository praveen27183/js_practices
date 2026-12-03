var num = [1, 3, 7, 9, 2, 2]
var target = 4
function twosum(num, target) {
    var result = []
    for (i = 0; i < num.length; i++) {
        var e1 = num[i]
        for (j = i + 1; j <= num.length; j++) {
            var e2 = num[j]
            var total = e1 + e2
            if (total == target) {
                result.push([e1, e2])
            }
        }
    }
    return result
} console.log(twosum(num, target))
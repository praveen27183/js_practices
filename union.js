// var n=[1,3,4,5,6]
// var m=[1,2,4,5,6,8,8,9]
// var arr=n.concat(m).sort()
// var ne=[...new Set(arr)]
// console.log(ne)
var n = [1, 3, 4, 5, 6]
var m = [1, 2, 4, 5, 6, 8, 8, 9]
function str(arr1, arr2) {
    var newarr = []
    for (i = 0; i < arr1.length; i++)
        var a = arr1[i]
    {
        if (!newarr.includes(arr2)) {
            newarr.push(arr1)
        }
    }
    return newarr
}
console.log(str(n,m))

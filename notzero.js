var number = [12,0,23,30, 0, 9, 9, 0, 0]
function n(arr) {
    var emp = []
    var p=[]
    
    for (i = 0; i <=arr.length-1; i++) {
        var m = arr[i]
        if (m> 0) {
            emp.push(m)
        }
        else{
            p.push(m)
        }
        var j=emp+p
    }
    
    return j
    
}
console.log("new array:",n(number))

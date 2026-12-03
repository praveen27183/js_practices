var arr1=[9,5,1,6]
var arr2=[9,8,1,6,8]
function intr(arr1,arr2){
    var emp=[]
    for (let num of arr1){
        if(arr2.includes(num) && !emp.includes(num)){
            emp.push(num)
        }

    }return emp
    
}
console.log(intr(arr1,arr2))
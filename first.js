// var name="praveen is a web developer"
// var caps=name.charAt(0).toUpperCase() + name.slice(1)
// console.log(caps)
var name="praveen is a web developer"
var caps=name.split(" ")
function count(arr){
    var to=[]
for(i=0;i<arr.length;i++){
    var va=arr[i].charAt(0).toUpperCase() + arr[i].slice(1)
    to.push(va)
    
}
return to.join(" ")

}


console.log(count(caps))
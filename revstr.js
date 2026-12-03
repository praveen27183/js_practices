var dstr="name"
var item =dstr.split("").reverse().join("")
console.log(dstr)
// console.log(item)
// using rev fucntin
function reverseString(str){
    let reversed = "";

    for(let i=str.length-1;i>=0;i--){
        reversed += str[i];
    }

    return reversed;
}
console.log(reverseString(dstr))


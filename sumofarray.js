var number=[1,2,3,4,5]
function sumarray(num){
    var sum=0
    for(const ch of num){
    // for(i=0;i<num.length;i++){
       
        sum+=ch
    }
    return sum
}
console.log(sumarray(number))
var num=[1,2,2,3,3,4,5,5,6,7,8,9,10]
// var u=[...new Set(num)]


function unique(n){
    var uni=[]
    for(var char of n){
        if(!uni.includes(char)){
uni.push(char)
        }
        else{

        }
    }
    return uni
}console.log(unique(num))
var n="variable is a number"
function  arr(str)
{
    var result=""
    for(i=0;i<str.length;i++){
        
        var m = str[i]
        if(m==" "){
            result+=" @20 "

        }
        else{
            result+=m
        }
    }
    return result
}
console.log(arr(n))
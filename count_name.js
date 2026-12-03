var name="abccf"
var target="c"
function count(str,target){
    var inc=[]
    
    for( var i=0;i<str.length;i++){
        var hi =str[i]
        if(inc[hi]){
            inc[hi]+=1
        }
        else{
            inc[hi]=1
        }
        for( var char of str){
        if(inc==target){
       return inc }
    }

         for (let hi of str) {
        if (inc[hi] > 1) {
            return hi;
        }
    }
    

        
    }
   
}
console.log(count(name,target))
function removeSpecial(str) {
    return str.replace(/[^a-zA-Z0-9 ]/g, "");
}

console.log(removeSpecial("Hello@123#World!"));
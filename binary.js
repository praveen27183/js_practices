var number=[1,6,2,3,5,6,4,8,7]
var target=4
var sort=number.sort()
function bi(arr,tar){
    var result=""
    var left=0
    var rigth=arr.length-1
    while(left<=rigth){
        let mid = Math.floor((left + rigth) / 2);
        if(arr[mid]===tar){
         mid}
        else if(arr[mid]<target){
            left=mid+1
        }
        else{
            rigth=mid-1
        }
    }
    return 
}
console.log(bi(sort,target))
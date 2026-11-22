// var number=["1","2","3","4","5","6","7","8","9","0"]
// const max =Math.max(..number)
// console.log(max)
var num = "praveen"
var mom = "mom"
function pal(word) {

  var p = "";
  for (i = word.length - 1; i >=0; i--) {
    p += word[i]
    
  }
 

  // const p=word.split("").reverse().join("") this is built in

  if (word == p) {
    console.log("this is palindrome")
  } else {
    console.log("not a palindrome")
  }
return p;

}

pal(mom)

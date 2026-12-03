// THIS IS BUILT IN SNAKE CASE
var name = "this is a pen";
// var split = name.split(" ").map(word => word[0].toUpperCase() + word.slice(1)).join("_");

// console.log(split); // Output: "This Is A Pen"
function snake(str) {
  var split = str.split(" ");
  
  for (var i = 1; i < split.length; i++) {
    split[i] = split[i][0].toUpperCase() + split[i].slice(1);
  }
  
  return split.join(" ");
}

console.log(snake(name)); // Output: "This_Is_A_Pen"

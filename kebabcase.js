    var name = "hello world";

function camelCase(str) {
  var split = str.split(" ");
  
  // Start loop from 1 because index 0 doesn't have an uppercase letter
  for (var i = 1; i < split.length; i++) {
    split[i] = split[i][0].toUpperCase() + split[i].slice(1);
  }
  
  return split.join("-");
}

console.log(camelCase(name)); // Output: "helloWorld"
var name = "new is the old animal";
function long(str) {
    var split = str.split(" ")
    var longest = split[0]
    
    for (i = 0; i < split.length; i++) {

        if (longest.length < split[i].length) {
            longest = split[i]
        }}

        return longest
    
} console.log(long(name))
var name = "india is my country"
function long(str) {

    
    var split = str.split(" ")
    var max = []
    for (i = 0; i < split.length; i++) {
var om=split[i]
        if (om.length > max.length) {
            max=om
        }

    } return max
}
console.log(long(name))
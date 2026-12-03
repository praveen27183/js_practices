var name1 = "listen"
var name2 = "silent"
function isAnagram(str1, str2) {
    if (name1.length != name2.length)
        
        return console.log("length is short")

    else {
        var a = name1.split("").sort().join("")
        var b = name2.split("").sort().join("")
        if (a == b) {
            return console.log("this is a anagram")
            
        }
        else{
            console.log("this is not anagram")
        }
        
    }
}
isAnagram(name1, name2) 
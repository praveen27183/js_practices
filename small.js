var number = [3, 4, 9, 6]
function max(num) {
    let max = num[0];
for (let i = 1; i < num.length; i++) {
if (num[i] < max) max = num[i];
}
return max;
}

console.log(max(number))
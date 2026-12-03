var number = [1, 3, 2, 8, 5]

function sort(num) {
    var sorted = [...num];
    for (let i = 0; i < num.length; i++) {
        for (let j = i + 1; j < num.length; j++) {
            if (sorted[i] > sorted[j]) {
                [sorted[i], sorted[j]] = [sorted[j], sorted[i]];

            }
        }
    }
    return sorted;
}

console.log(sort(number)); // Output: [1, 2, 3, 5, 8]

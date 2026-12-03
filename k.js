function kthLargest(arr, k) {
    let sorted = [...arr];

    for (let i = 0; i < sorted.length - 1; i++) {
        for (let j = 0; j < sorted.length - 1 - i; j++) {
            if (sorted[j] < sorted[j + 1]) {
                let temp = sorted[j];
                sorted[j] = sorted[j + 1];
                sorted[j + 1] = temp;
            }
        }
    }

    return sorted[k - 1];
}

console.log(kthLargest([3, 2, 1, 5, 6, 4], 1));
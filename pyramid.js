var p = "*";
var n = 4;

function py(arr) {
    for (let i = 1; i <= arr; i++) {
        let row = "";

        for (let j = 1; j <= arr - i; j++) {
            row += " ";
        }
        for (let m = 1; m <= 2 * i - 1; m++) {
            row += "*";
        }
        console.log(row);
    }
    for (let i = 1; i > arr; i++) {
        let row = "";

        for (let j = 1; j > arr - i; j++) {
            row += " ";
        }
        for (let m = 1; m > 2 * i - 1; m++) {
            row += "*";
        }
        console.log(row);
    }
}

py(n);

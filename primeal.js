function primeNumbers(n) {
    let result = [];
    if(n==1){
        console.log("not a prime"
    }
else{
    for (let num = 2; num <= n; num++) {
        let isPrime = true;

        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            result.push(num);
        }
    }

    return result;
}
}
console.log(primeNumbers(1));
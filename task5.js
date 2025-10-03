function primeFactors(n) {
    let res = '';
    for (let i = 2; i <= n; i++) {
        let count = 0;
        while (n % i === 0) {
            n /= i;
            count++;
        }
        if (count) {
            res += `(${i}${count > 1 ? `**${count}` : ''})`;
        }
    }
    return res;
}

console.log(primeFactors(86240)); 
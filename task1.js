function canBeWrittenAsSumOfTwoCubesInTwoWays(n) {
    const pairs = [];

    for (let a = 1; a * a * a < n; a++) {
        for (let b = a + 1; b * b * b < n; b++) {
            if (a ** 3 + b ** 3 === n) {
                pairs.push([a, b]);
            }
            if (b ** 3 + a ** 3 === n) {
                pairs.push([b, a]);
            }
        }
    }

    for (let i = 0; i < pairs.length; i++) {
        for (let j = i + 1; j < pairs.length; j++) {
            const set = new Set([...pairs[i], ...pairs[j]]);
            if (set.size === 4) {
                return true;
            }
        }
    }
    return false;
}


console.log(canBeWrittenAsSumOfTwoCubesInTwoWays(1729)); 
console.log(canBeWrittenAsSumOfTwoCubesInTwoWays(42));   
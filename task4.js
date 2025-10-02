function findMissing(arr) {
    const n = arr.length + 1;
    const total = (n * (arr[0] + arr[arr.length - 1])) / 2;
    const sum = arr.reduce((a, b) => a + b, 0);
    return total - sum;
}
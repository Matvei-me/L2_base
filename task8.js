function expandedForm(num) {
    return num
        .toString()
        .split('')
        .map((d, i, arr) => d === '0' ? '' : d + '0'.repeat(arr.length - i - 1))
        .filter(Boolean)
        .join(' + ');
}

console.log(12);
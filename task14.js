function isCircularlySorted(arr) {
    let n = arr.length;
    if (n <= 1) return true;
    let breaks = 0;
    for (let i = 0; i < n; i++) {
        if (arr[i] > arr[(i + 1) % n]) breaks++;
        if (breaks > 1) return false;
    }
    return true;
}
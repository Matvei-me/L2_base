function hexToRgbMap(hex) {
    hex = hex.replace('#', '').toLowerCase();
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return new Map([['r', r], ['g', g], ['b', b]]);
}
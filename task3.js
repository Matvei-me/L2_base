function whatCentury(year)
{
    const y = parseInt(year, 10);
    const c = Math.ceil(y / 100);
    const suffix = (c % 10 === 1 && c % 100 !== 11) ? 'st' :
                                 (c % 10 === 2 && c % 100 !== 12) ? 'nd' :
                                 (c % 10 === 3 && c % 100 !== 13) ? 'rd' : 'th';
    return c + suffix;
}

// Export for CommonJS so tests can require this module.
if (typeof module !== 'undefined' && module.exports) {
    module.exports = whatCentury;
}
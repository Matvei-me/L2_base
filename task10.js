function bingo(ticket, win) {
    let miniWins = ticket.reduce((count, [str, num]) => 
        count + [...str].some(char => char.charCodeAt(0) === num), 0);
    return miniWins >= win ? 'Winner!' : 'Loser!';
}

console.log(bingo([ [ 'ABC', 65 ], [ 'HGR', 74 ], [ 'BYHT', 74 ] ]))
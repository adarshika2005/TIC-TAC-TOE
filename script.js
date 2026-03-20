let currentplayer = 'X';
let array = Array(9).fill(null);

function checkWinner() {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (const combination of winningCombinations) {
        const [a, b, c] = combination;
        if (array[a] && array[a] === array[b] && array[a] === array[c]) {
            return array[a];
        }
    }

    return null;
}

function handleClick(el) {
    
    const id = Number(el.id);
    if (array[id]) {
        return;
    }
    array[id] = currentplayer;
     el.innerText= currentplayer;
      const winner = checkWinner();

    if (winner) {
        alert(winner + " is the winner!");
        return;
    }
    
    currentplayer = currentplayer === 'X' ? 'O' : 'X';
   
}
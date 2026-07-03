function createPlayer(name, marker){
    const getMarker = () => marker;

    return {name, marker, getMarker};
}



const gameboard = (() =>{
    const board = ["", "", "", "", "", "", "", "", ""];


    const getBoard = () => board;

    const markCell = (index, marker) => {
        if (board[index]) return;
        board[index] = marker;
    };

    return {getBoard, markCell};
})();



const gameController = (() => {
    const player1 = createPlayer("Player1", "X");
    const player2 = createPlayer("Player2", "O");

    const getPlayer = () => [player1, player2];

    let gameOver = false;
    
    gameboard.getBoard();

    let activePlayer = player1;
    const switchPlayer = () => {
        activePlayer = activePlayer === player1 ? player2 : player1;
    };

    const getActivePlayer = () => activePlayer;

    const playRound = (index) => {
        gameboard.markCell(index, activePlayer.marker);

        displayController.renderBoard();

        const winner = checkWinner();
        if (winner) {
            gameOver = true;
            return `${winner.name} wins!`;
        }

        const tie = checkTie();
        if (tie) {
            gameOver = true;
            return "Tie!";
        } 

        switchPlayer();

        displayController.renderDisplay();
    };

    const getGameOver = () => gameOver;

    const winningPattern = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    const checkWinner = () => {
        const board = gameboard.getBoard();
        
        for (let i = 0; i < winningPattern.length; i++) {
            const combination = winningPattern[i];
            const a = board[combination[0]];
            const b = board[combination[1]];
            const c = board[combination[2]];

            if (a !== "" && a === b && b === c) {
                return activePlayer;
            }
        }
    };

    const checkTie = () => {
        const board = gameboard.getBoard();

        for (let i = 0; i < board.length; i++) {
            if (board[i] === "") return;
        }

        return true;
    };


    const reset = () => {
        const board = gameboard.getBoard();
        board.forEach((_, i) => board[i] = "");
        gameOver = false;
        activePlayer = player1;
    };

    return {getPlayer, getActivePlayer, playRound, reset, getGameOver};
})();


const displayController = (() => {
    const cells = document.querySelectorAll(".board button");
    const displayName = document.querySelector(".display-name");
    const result = document.querySelector(".result");
    const player1Name = document.querySelector("#player1");
    const player2Name = document.querySelector("#player2");
    const submitName = document.querySelector(".input-container button");
    const reset = document.querySelector(".reset");

    
    

    const renderBoard = () => {
        const board = gameboard.getBoard();
        cells.forEach((cell, index) => {
        
        cell.textContent = board[index];
        });
    };

    cells.forEach((cell, index) => {
        cell.addEventListener("click", () => {
            if (cell.textContent !== "") return;
            if (gameController.getGameOver()) return;
            const outcome = gameController.playRound(index);
            if (outcome) {
                result.textContent = outcome;
            } 
        });
    });

    const renderDisplay = () => {
        const players = gameController.getActivePlayer().name;
        displayName.textContent = players;
    };

    submitName.addEventListener("click", (e) => {
        e.preventDefault();
        const players = gameController.getPlayer();
        if (player1Name.value === "" || player2Name.value ==="") return;

        players[0].name = player1Name.value;
        players[1].name =player2Name.value;

        renderDisplay();
    }) 

    reset.addEventListener("click", () => {
        gameController.reset();
        renderBoard();
        result.textContent = "";
        renderDisplay();
    })


    return {renderBoard, renderDisplay};
})();



displayController.renderDisplay();




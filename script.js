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

    gameboard.getBoard();

    let activePlayer = player1;
    const switchPlayer = () => {
        activePlayer = activePlayer === player1 ? player2 : player1;
    };

    const getActivePlayer = () => activePlayer;

    const playRound = (index) => {
        gameboard.markCell(index, activePlayer.marker);

        switchPlayer();
    };

    return {getActivePlayer, playRound};
})();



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



import { createContext, useEffect, useState } from "react";

const alphanet = 'abcdefghijklmnopqrstuvwxyz';


function createDeepCopy(doubleArray) {
    return [
        ...[doubleArray[0]],
        ...[doubleArray[1]],
        ...[doubleArray[2]],
        ...[doubleArray[3]],
    ]
}

export const boggleContext = createContext();

export default function BoggleProvider(props) {

    const [boardState, setBoardState] = useState([[]]);
    const [answersState, setAnswerState] = useState([]);
    const [currentGuessState, setCurrentGuessState] = useState('');
    const [trackingBoardState, setTrackingBoardState] = useState([[]]);

    function createTrackingBoard() {
        const newTrackingBoard = []
        for(let i = 0; i < 4; i++) {
            const newTrackingRow = []
            for(let j = 0; j < 4; j++) {
                newTrackingRow.push(false);
            }
            newTrackingBoard.push(newTrackingRow)
        }
        setTrackingBoardState(newTrackingBoard); 
    }

    function createBoard() {
        const board = [];
        for(let i = 0; i < 4; i++) {
            board.push([]);
            for(let j = 0; j < 4; j++) {
                board[i].push(alphanet[Math.floor(Math.random() * alphanet.length)]);
            }
        }
        setBoardState(board);
    }

    useEffect(() => {
        createBoard();
        createTrackingBoard();
    }, []);

    function addToGuess(x, y) {
        const newLetter = boardState[x][y]
        const hasGuessed = trackingBoardState[x][y]
        if(!hasGuessed) {
            setCurrentGuessState(currentGuessState + newLetter);
            const newTrackingBoard = createDeepCopy(trackingBoardState)
            newTrackingBoard[x][y] = true;
            setTrackingBoardState(newTrackingBoard);
        }
    }

    function cellIsGuessed(x,y) {
        return trackingBoardState[x][y];
    }

    function makeGuess() {
        if(currentGuessState) { // false if empty string/''
            const newAnswerState = [...answersState, currentGuessState];
            setAnswerState(newAnswerState);
            setCurrentGuessState('');
            createTrackingBoard();
        }
    }

    function resetBoard() {
        createBoard();
        createTrackingBoard();
        setAnswerState([]);
        setCurrentGuessState('')
    }

    const globalDataAndFunctions = {
        boardState: boardState,
        currentGuessState: currentGuessState,
        addToGuess: addToGuess,
        cellIsGuessed: cellIsGuessed,
        makeGuess: makeGuess,
        resetBoard: resetBoard,
        answersState: answersState
    }

    return <boggleContext.Provider value={globalDataAndFunctions}>
        {props.children}
    </boggleContext.Provider>

}
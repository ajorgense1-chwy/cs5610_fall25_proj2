import { createContext, useState } from "react";

export const ticContext = createContext();

const board = [
    ['', '', ''],
    ['', '', ''],
    ['', '', '']
]

export default function TicTacToeProviver(props) {

    const [boardState, setBoardState] = useState(board)

    function setBoardValue (x, y, value) {
        if(value === 'KeyO' || value === 'KeyX' || value === 'Backspace') {
            let newValue = '';
            if (value === 'KeyX') {
                newValue = 'X'
            } else if (value === 'KeyO') {
                newValue = 'O'
            }
            const newBoard = [...boardState];
            newBoard[y][x] = newValue;
            setBoardState(newBoard)
        } else {
            return
        }


    }

    function getBoardValue(x, y){
        return boardState[y][x]
    }

    const ticTacToeAPI = {
        getBoardValue: getBoardValue,
        setBoardValue: setBoardValue,
    }

    return <ticContext.Provider value={ticTacToeAPI} >
        {props.children}
    </ticContext.Provider>

}
import { useContext } from "react";
import "./BoggleGame.css";
import { boggleContext } from "./BoggleProvider";
import BoggleCell from "./BoggleCell";


export default function BoggleBoard() { 

    const boggleDataAndFuncs = useContext(boggleContext);
    const board = boggleDataAndFuncs.boardState;

    const boardComponent = 
        board.map((row, rowIdx) => {
            return <div className='boggleRow'>{row.map((cell, cellIdx) => {
                return <BoggleCell x={rowIdx} y={cellIdx} />
            })}</div>
        })

    return (
        <div>
            {boardComponent}
        </div>
    )
}
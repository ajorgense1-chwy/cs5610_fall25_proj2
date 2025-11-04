import { useContext } from "react";
import { boggleContext } from "./BoggleProvider";
import './BoggleCell.css'

export default function BoggleCell(props) {

    const {x, y} = props;

    const boggleDataAndFuncs = useContext(boggleContext);
    const value = boggleDataAndFuncs.boardState[x][y];
    const cellIsGuessed = boggleDataAndFuncs.cellIsGuessed

    const addToGuess = boggleDataAndFuncs.addToGuess

    const className = cellIsGuessed(x,y) ? "boggleCell selectedCell" : "boggleCell"

    //selectedCell
    return (
        <div className={className} onClick={() => addToGuess(x, y)}>
            {value}
        </div>
    )
}
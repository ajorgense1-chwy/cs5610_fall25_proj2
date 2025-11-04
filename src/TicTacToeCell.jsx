import { useContext } from "react";
import { ticContext } from "./TicTacToeProvider";

export default function TicTacToeCell(props) {
    const ticTacToeBoardAPIs = useContext(ticContext);

        // getBoardValue: getBoardValue,
        // setBoardValue: setBoardValue,

    const x = props.x;
    const y = props.y;

    const currentValue = ticTacToeBoardAPIs.getBoardValue(x, y);

    return (<input value={currentValue} onKeyDown={(event) => ticTacToeBoardAPIs.setBoardValue(x, y, event.code)}/>)


}
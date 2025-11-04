import TicTacToeCell from "./TicTacToeCell";

export default function TikTakToe() {

    return (
        <div>
            <h1>Tic Tac Toe</h1>
        <div>
            <TicTacToeCell y={0} x={0}/>
            <TicTacToeCell y={0} x={1}/>
            <TicTacToeCell y={0} x={2}/>
        </div>
        <div>
            <TicTacToeCell y={1}  x={0}/>
            <TicTacToeCell y={1} x={1} />
            <TicTacToeCell y={1} x={2} />
        </div>
        <div>
            <TicTacToeCell y={2} x={0}/>
            <TicTacToeCell y={2} x={1}/>
            <TicTacToeCell y={2} x={2}/>
        </div>

        </div>

    )
}
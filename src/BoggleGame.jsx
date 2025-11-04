import { useContext } from 'react';
import './BoggleGame.css'
import { boggleContext } from './BoggleProvider';
import BoggleBoard from './BoggleBoard';


export default function BoggleGame() {

    const currentScore = [
        'apple',
        'app',
        'lap'
    ];

    const globalDataAndFunctions = useContext(boggleContext)
    const currentGuessState = globalDataAndFunctions.currentGuessState;
    const {makeGuess, resetBoard, answersState } = globalDataAndFunctions;

    const guessesComponent = [];
    for(let i = 0; i < answersState.length; i++) {
        const indGuessComponent = (<div>
            {answersState[i]}
        </div>)
        guessesComponent.push(indGuessComponent)
    }

    return (
        <div>
            <h1>Hunters Boggle</h1>
            <h3>It'll boggle your mind</h3>
            <h2>
                Options
            </h2>
            <div>
                <button onClick={resetBoard}>
                    Reset
                </button>
            </div>
            <div>
                <button onClick={makeGuess}>
                    Make Guess
                </button>
            </div>
            <h2>
                Current Guess:
            </h2>
            <div>
                {currentGuessState}
            </div>

            <BoggleBoard />
            <h2>
                Guesses
            </h2>
            {guessesComponent}

        </div>


    )


}
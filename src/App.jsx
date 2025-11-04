import { useContext, useEffect, useState } from "react";
import Rectangle from "./Rectangle";
import RectangleRow from "./RectangleRow";
import { rectangleContext } from "./RectangleProvider";
import NavBar from "./NavBar";


function App() {
  // console.log("App() was called/created/rerenderd");

  const [exclaimState, setExclaimState] = useState(' :) ');
  
  const rectangleAPI = useContext(rectangleContext);
  console.log("rectangle API: ")
  console.log(rectangleAPI)

  // const [globalRectangleClickerCount, setGlobalRectangleClicketCounter] = useState(0)

  // function updateGlobalClickerCount() {
  //   const count = globalRectangleClickerCount + 1;
  //   setGlobalRectangleClicketCounter(count)
  // }
  // useReducer
  // useContext
  // useEffect


  // useEffect(function iWasRun() {
  //   console.log("!!!!!!!I was run inside of the use effec!!!!!")
  // }, [randomNumberState])


  let exclamations = "!!!!"

  const helloWord = "hello"
  const username = "hunter"
   
  const welcomeMessage = helloWord + " " + username + ", welcome to the website!"

  function flipEmojiStr() {
    const newNumber = Math.floor(Math.random() * 4);
    // setRandomNumberState(newNumber)
    if(exclaimState === ' :) ') {
      setExclaimState(' (: ')
    } else {
      setExclaimState(' :) ')
    }
  }

  function addExclamation() {
    exclamations = exclamations + "!"
  }

  return (
    <div>
      <NavBar />
      <h1>My Website!</h1>
      <div>
        The rectangles have been clicked {rectangleAPI.count} times!
      </div>
      <RectangleRow />
      <div>
        <button onClick={flipEmojiStr}>
          Flip emoji
        </button>
      </div>
    </div>
  )

}
  // console.log("Starting App component function...")

  // const [numberState, setNumberState] = useState(0);

  // let currentNumber = 0;

  // function clickedTheButton() {
  //   setNumberState(numberState + 1)
  //   currentNumber += 1;
  //   console.log("Current Number", currentNumber)
  //   console.log("I was clicked!")
  // }

  // console.log("Returning new component")
  // console.log("By the way, the current number value is ", currentNumber)
  // return (<div>
  //   The current number is {numberState}
  //   <div>
  //     <button onClick={clickedTheButton}>
  //       Click Me :)
  //     </button>

  //   </div>
  // </div>)
// }

export default App


//


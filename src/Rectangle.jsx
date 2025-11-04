import { useContext } from 'react';
import './Rectangle.css';
import { rectangleContext } from './RectangleProvider';

function Rectangle(props) {

    const rectangleAPI = useContext(rectangleContext)
    const incrementFunc = rectangleAPI.incrementFunc;

    const clickerFunc = props.counterFunc;

    let color = props.color;
    if (color) {
        color = color + "Border";
    }

    let dataToRectangle = props.wordStr ;

    if (!dataToRectangle) {
        dataToRectangle = props.children;
    }

    return (
        <div className={'border ' + color} onClick={incrementFunc}>
            {dataToRectangle}
        </div>)
}

export default Rectangle;


/*
RectangleProvider - 
    App -
        RectangleRow - 
            Rectangle - 
*/
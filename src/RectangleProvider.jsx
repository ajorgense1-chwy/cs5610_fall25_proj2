import { createContext, useState } from "react";

export const rectangleContext = createContext();

export default function RectangleProvider(props) {
    const [rectCounterCount, setRectangleCounterCount] = useState(0);

    function incrementCount() {
        setRectangleCounterCount(rectCounterCount + 1)
    }

    const rectangleAPI = {
        count: rectCounterCount,
        incrementFunc: incrementCount,
    }

    return (
        <rectangleContext.Provider value={rectangleAPI}>
            {props.children}
        </rectangleContext.Provider>
    )
}
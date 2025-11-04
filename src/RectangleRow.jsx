import Rectangle from "./Rectangle"

export default function RectangleRow(props) {
    return (<div>
        <Rectangle wordStr={'hunter'} color={"red"} 
      />
      <Rectangle wordStr={'word'} length={1}
      />
      <Rectangle wordStr={'hat'} color={"green"}
      />
    <Rectangle>
        <h1>
            I am inside of a Rectangle
        </h1>
    </Rectangle>
    </div>
    )
}
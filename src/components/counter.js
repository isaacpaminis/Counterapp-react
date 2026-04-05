import{ useState } from "react";
function Counter() {
const [count, setCount] = useState(0)
function increment(){
setCount(count+1)
}
function decrement(){
setCount(count-1)
}
function reset(){
setCount(0)
}
return(
<div className="counter-container">
<h1>Count Tracker</h1>
<h2 className="count">{count}</h2>
 {count === 0 && (
        <p className="warning">Minimum limit reached</p>
      )}
 
<div className="buttons">
<button onClick={increment}>+</button>
<button onClick={decrement} disabled={count === 0}> - </button>
<button onClick={reset}>Reset</button>
</div>
</div>
    )
}

export default Counter

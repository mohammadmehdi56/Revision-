import React from 'react'
import { useState } from 'react'

const CounterComponent = () => {

    const [count, setCount] = useState(1)


    console.log(count);

    return (
        <div>
            <p>Counter: {count}</p>
            <h2>Number is {count % 2 === 0 ? "Ever" : "odd"} </h2>
            <button onClick={() => { setCount(count - 1) }}>decrement</button>
            <button onClick={() => { setCount(count + 1) }}>increment</button>
        </div>
    )
}

export default CounterComponent

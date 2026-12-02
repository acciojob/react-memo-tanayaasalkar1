import React, {memo} from 'react'

function ReactMemo({count, setCount}) {
    console.log("ReactMemo rendered");
    return (
        <>
          <h3>Count is: {count}</h3>
          <button onClick={()=>setCount(prev => prev + 1)}>Increment</button>
        </>
    )
}

export default memo(ReactMemo)

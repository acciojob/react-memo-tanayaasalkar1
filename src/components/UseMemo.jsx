import React, {useMemo, useState, useEffect} from 'react'

function UseMemo({newTodo, setNewTodo}) {

    const [input, setInput] = useState("")

    function addTodo() {
    setNewTodo(previous => [
        ...previous,
        "New todo"
    ]);
}
useEffect(() => {
    console.log("Todo list updated:", newTodo);
}, [newTodo]);

function submitTodo() {
    if (input.length > 5) {

        setNewTodo(previous => [
            ...previous,
            input
        ]);

        // Clear input here
        setInput("")
    }
}
    const totalChars = useMemo(()=>{
       return newTodo.reduce((total, current) => {
            return total + current.length;
        }, 0);
      
    }, [newTodo])

    return (


        <>
            <ul>
            {
                newTodo.map((todo, index)=>(
                     <li key={index}>{todo}</li>
                ))
            }
            </ul>
            <button onClick={addTodo}>Add Todo </button>
            <br/>
            <br/>
            <input type="text" 
            placeholder="Enter you next task..."
            value={input}
            onChange={(e)=>setInput(e.target.value)}
            
            />
             <br/>
            <br/>
            <button onClick={submitTodo}>Submit todo</button>
 <br/>
            <br/>
            <h4>Total Characters: {totalChars}</h4>
        </>
    )
}

export default UseMemo

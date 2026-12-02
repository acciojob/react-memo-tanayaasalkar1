import React, { useState, useCallback } from 'react';
import ReactMemo from './ReactMemo.jsx'
import UseMemo from './UseMemo.jsx'


function App() {
    const [newTodo, setNewTodo] = useState([]);
    const [count, setCount] = useState(0);


  return (
      <div>
        <ReactMemo count={count} setCount={setCount}/>
        
        <UseMemo newTodo={newTodo} setNewTodo={setNewTodo}/>
          
      </div>
  );
}

export default App;

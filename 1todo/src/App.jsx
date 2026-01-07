import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [input,setInput]=useState("")
 const addTodo = () => {
    if (input.trim() === "") return; // agar input khali ho to kuch mat karo
    setTodos([...todos, input]); // purane todos + naya todo
    setInput(""); // input box reset
  };

const removeTodo = (index) => {
  // ek nayi list bnao jisme wo todo na ho jise delete karna hai
  const updatedList = todos.filter((todo, i) => {
    return i !== index; // jis item ka index match nhi kare, use rakho
  });

  // updated list se todos update karo
  setTodos(updatedList);
};

  

  return (
    <>

    <h3>type something</h3>
    <input 
    type="text"
    value={input}
    onChange={(e) => setInput(e.target.value)}
    placeholder='enter a task'
    />
    {todos.map((todo, index) => (
  <div key={index}>
    {todo}
    <button onClick={() => removeTodo(index)}>❌</button>
  </div>
))}


     <button onClick={addTodo}>Add</button>
     {todos.map((todo, index) => (
  <div key={index}>{todo}</div>
  ))}

     






    </>
  )
}

export default App

import { useState } from "react";
import reactLogo from "./assets/react.svg";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodos, setNewTodos] = useState("");
  const [editTodosIndex, setEditTodosIndex] = useState(null);

  const handleAddTodos = () => {
    if (newTodos.trim() === "") return;
    setTodos([...todos, newTodos]);
    setNewTodos("");
  };

  const handleEditTodo = (Index)=>{
    setNewTodos(todos[Index]);
    setEditTodosIndex(Index)
  }
  const handleDeleteTodo = ()=>{
     const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };



  return (
    <>
      <div className="bg-amber-600 text-3xl text-center text-black m-4 p-4">
        Todos App
      </div>
      <div className="bg-gray-500 p-4 flex items-center content-center ">
        <input
          type="text"
          className="border-2 border-amber-50 text-2xl rounded-2xl w-44"
          value={newTodos}
          onChange={(e) => setNewTodos(e.target.value)}
        />
        <button
        onClick={handleAddTodos}
        className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
        >Add Todos</button>
        <button
        className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded"
        >Update Todos</button>
      </div>

      <div className="bg-green-300">
        <ul>
            {todos.map((todo, index)=>(
              <li
              className="space-y-2"
              key={index}>
              <span>{todo}</span>
              <button
              className=""
              onClick={()=> handleEditTodo(index)}
              >Edit</button>
              <button
              onClick={()=> handleDeleteTodo(index)}
              >Delete</button>
            </li>
            )
            )}
          </ul>
      </div>
    
    </>
  );

}
export default App;

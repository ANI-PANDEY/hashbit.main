import React, { useState } from 'react';

function App() {
  const [task, setTask] = useState('');
  const [todoList, setTodoList] = useState([]);

  const addTask = () => {
    if (task.trim() === '') return;

    const newTask = { id: Date.now(), text: task };
    
    // Create new list and sort alphabetically
    const updatedList = [...todoList, newTask].sort((a, b) => 
      a.text.toLowerCase().localeCompare(b.text.toLowerCase())
    );

    setTodoList(updatedList);
    setTask(''); // Clear input
  };

  const deleteTask = (id) => {
    setTodoList(todoList.filter((item) => item.id !== id));
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '400px', margin: '0 auto' }}>
      <h1>Todo List</h1>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          style={{ flex: 1, padding: '10px' }}
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a new task..."
        />
        <button onClick={addTask} style={{ padding: '10px', cursor: 'pointer' }}>Add</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todoList.map((item) => (
          <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #ddd' }}>
            {item.text}
            <button onClick={() => deleteTask(item.id)} style={{ color: 'red', cursor: 'pointer' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
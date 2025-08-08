import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import './App.css';

const initialTasks = [
  { id: '1', text: 'Learn React', completed: false },
  { id: '2', text: 'Build a To-Do App', completed: false },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState('all');
  const [input, setInput] = useState('');

  const handleAddTask = () => {
    if (input.trim()) {
      setTasks([...tasks, { id: Date.now().toString(), text: input, completed: false }]);
      setInput('');
    }
  };

  const handleDelete = (id) => setTasks(tasks.filter(task => task.id !== id));
  const handleToggle = (id) => setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  const handleEdit = (id, newText) => setTasks(tasks.map(task => task.id === id ? { ...task, text: newText } : task));

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(tasks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setTasks(items);
  };

  const filteredTasks = tasks.filter(task =>
    filter === 'completed' ? task.completed :
    filter === 'active' ? !task.completed :
    true
  );

  return (
    <div className="app">
      <h1>To-Do List</h1>
      <div className="input-group">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Add a task..." />
        <button onClick={handleAddTask}>Add</button>
      </div>
      <div className="filters">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('active')}>Active</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
      </div>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="tasks">
          {(provided) => (
            <ul {...provided.droppableProps} ref={provided.innerRef}>
              {filteredTasks.map((task, index) => (
                <Draggable key={task.id} draggableId={task.id} index={index}>
                  {(provided) => (
                    <li ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                      <input type="checkbox" checked={task.completed} onChange={() => handleToggle(task.id)} />
                      <span
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => handleEdit(task.id, e.target.textContent)}
                        className={task.completed ? 'completed' : ''}
                      >
                        {task.text}
                      </span>
                      <button onClick={() => handleDelete(task.id)}>Delete</button>
                    </li>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default App;
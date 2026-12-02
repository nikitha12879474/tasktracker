import { useState } from 'react'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  const addTask = (e) => {
    e.preventDefault()
    if (task.trim()) {
      setTasks([...tasks, task])
      setTask('')
    }
  }

  return (
    <div>
      <h2>Task Tracker</h2>

      <form onSubmit={addTask}>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
        />
        <button>Add</button>
      </form>

      {tasks.map((t, i) => (
        <p key={i}>
          {t}
          <button onClick={() =>
            setTasks(tasks.filter((_, index) => index !== i))
          }>Delete</button>
        </p>
      ))}
    </div>
  )
}

export default App
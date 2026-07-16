import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review FlyRank onboarding docs', done: true },
    { id: 2, text: 'Finish Week 3 React assignment', done: false },
  ])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')

  const addTask = (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return
    const newTask = { id: Date.now(), text: trimmed, done: false }
    setTasks([newTask, ...tasks])
    setInput('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.done))
  }

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.done
    if (filter === 'completed') return t.done
    return true
  })

  const remaining = tasks.filter((t) => !t.done).length

  return (
    <div className="page">
      <div className="board">
        <header className="board-header">
          <span className="eyebrow">Foundations · Week 3</span>
          <h1>Today's Tasks</h1>
          <p className="subtitle">
            {remaining === 0
              ? 'All caught up. Nice work.'
              : `${remaining} task${remaining === 1 ? '' : 's'} left to do`}
          </p>
        </header>

        <form className="add-form" onSubmit={addTask}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new task..."
            aria-label="New task"
          />
          <button type="submit">Add</button>
        </form>

        <div className="filters">
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              className={filter === f ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <ul className="task-list">
          {filteredTasks.length === 0 && (
            <li className="empty-state">
              {filter === 'completed'
                ? 'No completed tasks yet.'
                : filter === 'active'
                ? 'Nothing pending here.'
                : 'No tasks yet. Add your first one above.'}
            </li>
          )}
          {filteredTasks.map((task) => (
            <li key={task.id} className={task.done ? 'task done' : 'task'}>
              <label className="task-label">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                <span className="checkmark" aria-hidden="true"></span>
                <span className="task-text">{task.text}</span>
              </label>
              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
                aria-label={`Delete ${task.text}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        {tasks.some((t) => t.done) && (
          <footer className="board-footer">
            <button className="clear-btn" onClick={clearCompleted}>
              Clear completed
            </button>
          </footer>
        )}
      </div>
    </div>
  )
}

export default App

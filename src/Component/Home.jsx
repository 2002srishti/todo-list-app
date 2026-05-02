import React, { useState } from 'react'
import '../Style/Home.css'

function Home() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Design the UI', done: true },
    { id: 2, text: 'Build React components', done: false },
  ])
  const [inputVal, setInputVal] = useState('')
  const [filter, setFilter] = useState('all') // all | active | done

  function handleSubmit(e) {
    e.preventDefault()
    const text = inputVal.trim()
    if (!text) return
    if (todos.find(t => t.text.toLowerCase() === text.toLowerCase())) return
    setTodos([...todos, { id: Date.now(), text, done: false }])
    setInputVal('')
  }

  function toggleDone(id) {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function deleteTodo(id) {
    setTodos(todos.filter(t => t.id !== id))
  }

  function clearDone() {
    setTodos(todos.filter(t => !t.done))
  }

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.done
    if (filter === 'done') return t.done
    return true
  })

  const doneCount = todos.filter(t => t.done).length
  const activeCount = todos.filter(t => !t.done).length

  return (
    <div className="todo-page">
      {/* Background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <div className="todo-container">
        {/* Header */}
        <div className="todo-header">
          <div className="todo-header-top">
            <h1 className="todo-title">My Tasks</h1>
            <div className="todo-stats">
              <span className="stat active-stat">{activeCount} left</span>
              {doneCount > 0 && (
                <button className="clear-btn" onClick={clearDone}>
                  Clear done
                </button>
              )}
            </div>
          </div>

          {/* Progress bar */}
          {todos.length > 0 && (
            <div className="progress-wrap">
              <div
                className="progress-bar"
                style={{ width: `${(doneCount / todos.length) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Input */}
        <form className="todo-form" onSubmit={handleSubmit}>
          <div className="todo-input-wrap">
            <span className="todo-input-icon">✦</span>
            <input
              className="todo-input"
              type="text"
              placeholder="Add a new task..."
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              autoComplete="off"
            />
          </div>
          <button className="todo-add-btn" type="submit">Add</button>
        </form>

        {/* Filter tabs */}
        <div className="todo-filters">
          {['all', 'active', 'done'].map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* List */}
        <ul className="todo-list">
          {filtered.length === 0 && (
            <li className="todo-empty">
              <span>✦</span>
              <p>{filter === 'done' ? 'No completed tasks yet' : 'Nothing here — add something!'}</p>
            </li>
          )}
          {filtered.map((todo, i) => (
            <li
              key={todo.id}
              className={`todo-item ${todo.done ? 'done' : ''}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <button
                className={`todo-check ${todo.done ? 'checked' : ''}`}
                onClick={() => toggleDone(todo.id)}
                aria-label="Toggle done"
              >
                {todo.done ? '✓' : ''}
              </button>
              <span className="todo-text">{todo.text}</span>
              <button
                className="todo-delete"
                onClick={() => deleteTodo(todo.id)}
                aria-label="Delete"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {/* Footer */}
        {todos.length > 0 && (
          <p className="todo-footer">
            {doneCount} of {todos.length} tasks completed
          </p>
        )}
      </div>
    </div>
  )
}

export default Home

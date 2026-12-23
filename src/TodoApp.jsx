import { useState, useEffect } from 'react'

function TodoApp() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  })
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
    document.title = `Tasks: ${tasks.filter(t => !t.done).length} pending`
  }, [tasks])

  const addTask = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setTasks([...tasks, { id: Date.now(), text: text.trim(), done: false }])
    setText('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const filtered = tasks.filter(t => {
    if (filter === 'done') return t.done
    if (filter === 'pending') return !t.done
    return true
  })

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>✅ My To-Do Tracker</h1>
      <p>Total: {tasks.length} | Done: {tasks.filter(t => t.done).length} | Pending: {tasks.filter(t => !t.done).length}</p>
      <form onSubmit={addTask} style={{ display: 'flex', gap: '8px' }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add new task..." style={{ flex: 1, padding: '10px' }} />
        <button type="submit" style={{ padding: '10px 16px', background: '#2563eb', color: 'white', border: 'none' }}>Add</button>
      </form>
      <div style={{ margin: '12px 0', display: 'flex', gap: '8px' }}>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('pending')}>Pending</button>
        <button onClick={() => setFilter('done')}>Done</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filtered.map(t => (
          <li key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', border: '1px solid #ddd', marginBottom: '8px' }}>
            <span onClick={() => toggleTask(t.id)} style={{ textDecoration: t.done ? 'line-through' : 'none', cursor: 'pointer' }}>
              {t.done ? '✅ ' : '⬜ '} {t.text}
            </span>
            <button onClick={() => deleteTask(t.id)}>❌</button>
          </li>
        ))}
      </ul>
      {filtered.length === 0 && <p>No tasks here!</p>}
    </div>
  )
}

export default TodoApp
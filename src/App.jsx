import { useEffect, useState } from 'react'
import { supabase, supabaseError } from './supabaseClient'
import './App.css'

async function loadTasks() {
  if (!supabase) return { data: [], error: null }
  return supabase.from('tasks').select('id, title, done')
}

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(Boolean(supabase))
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState(supabaseError)

  useEffect(() => {
    if (!supabase) return

    loadTasks().then(({ data, error }) => {
      if (error) {
        setError(error.message)
      } else {
        setTasks(data ?? [])
      }
      setLoading(false)
    })
  }, [])

  async function handleAddTask(event) {
    event.preventDefault()
    if (!supabase) return

    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    setAdding(true)
    setError(null)

    const { error: insertError } = await supabase
      .from('tasks')
      .insert({ title: trimmedTitle })

    if (insertError) {
      setError(insertError.message)
    } else {
      setTitle('')
      const { data, error: fetchError } = await loadTasks()
      if (fetchError) {
        setError(fetchError.message)
      } else {
        setTasks(data ?? [])
      }
    }

    setAdding(false)
  }

  return (
    <main style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'sans-serif' }}>
      <h1>Tasks</h1>

      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task title"
          style={{ flex: 1, padding: '0.5rem' }}
        />
        <button type="submit" disabled={adding || !supabase}>
          {adding ? 'Adding...' : 'Add'}
        </button>
      </form>

      {loading && <p>Loading tasks...</p>}
      {error && <p style={{ color: 'crimson' }}>{error}</p>}

      {!loading && !error && tasks.length === 0 && <p>No tasks found.</p>}

      {!loading && !error && tasks.length > 0 && (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              #{task.id} — {task.title} ({task.done ? 'Done' : 'Not done'})
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App

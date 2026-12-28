import { useEffect, useMemo, useState } from "react"

export type TaskPriority = "Rendah" | "Sedang" | "Tinggi"
export type TaskCategory = "Kerja" | "Belajar" | "Pribadi"

export interface TaskItem {
  id: string
  title: string
  priority: TaskPriority
  category: TaskCategory
  done: boolean
  createdAt: string
}

const STORAGE_KEY = "frp-task-manager-v1"

const INITIAL_TASKS: TaskItem[] = [
  {
    id: "t-1",
    title: "Rapikan komponen UI dan animasi GSAP portofolio",
    priority: "Tinggi",
    category: "Kerja",
    done: true,
    createdAt: "Hari ini",
  },
  {
    id: "t-2",
    title: "Pelajari custom hooks & state management di React",
    priority: "Sedang",
    category: "Belajar",
    done: false,
    createdAt: "Hari ini",
  },
  {
    id: "t-3",
    title: "Push pembaruan proyek ke repository GitHub",
    priority: "Rendah",
    category: "Pribadi",
    done: false,
    createdAt: "Hari ini",
  },
]

interface TaskManagerAppProps {
  onClose: () => void
}

export function TaskManagerApp({ onClose }: TaskManagerAppProps) {
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_TASKS
  })

  const [title, setTitle] = useState("")
  const [priority, setPriority] = useState<TaskPriority>("Sedang")
  const [category, setCategory] = useState<TaskCategory>("Kerja")
  const [filter, setFilter] = useState<"Semua" | "Aktif" | "Selesai">("Semua")
  const [search, setSearch] = useState("")

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // ignore storage errors
    }
  }, [tasks])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onClose])

  const stats = useMemo(() => {
    const total = tasks.length
    const done = tasks.filter((t) => t.done).length
    const active = total - done
    const pct = total ? Math.round((done / total) * 100) : 0
    return { total, done, active, pct }
  }, [tasks])

  const visibleTasks = useMemo(() => {
    const q = search.trim().toLowerCase()
    return tasks.filter((t) => {
      if (filter === "Aktif" && t.done) return false
      if (filter === "Selesai" && !t.done) return false
      if (q && !t.title.toLowerCase().includes(q) && !t.category.toLowerCase().includes(q)) return false
      return true
    })
  }, [tasks, filter, search])

  const addTask = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = title.trim()
    if (!clean) return
    const next: TaskItem = {
      id: `t-${Date.now()}`,
      title: clean,
      priority,
      category,
      done: false,
      createdAt: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short" }),
    }
    setTasks((prev) => [next, ...prev])
    setTitle("")
  }

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.done))
  }

  return (
    <div
      className="tm-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tm-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="tm-shell">
        <header className="tm-header">
          <div>
            <span className="gp-index" style={{ marginBottom: 4 }}>Mini Web App</span>
            <h2 id="tm-title" className="tm-title">Task Manager</h2>
          </div>
          <button type="button" className="tm-close" onClick={onClose} aria-label="Tutup Task Manager">
            ✕
          </button>
        </header>

        <div className="tm-stats">
          <div className="tm-stat">
            <span>Total</span>
            <strong>{stats.total}</strong>
          </div>
          <div className="tm-stat">
            <span>Aktif</span>
            <strong>{stats.active}</strong>
          </div>
          <div className="tm-stat">
            <span>Selesai</span>
            <strong>{stats.done}</strong>
          </div>
          <div className="tm-progress-wrap">
            <div className="tm-progress-label">
              <span>Progres</span>
              <span>{stats.pct}%</span>
            </div>
            <div className="gp-track">
              <div className="tm-progress-bar" style={{ width: `${stats.pct}%` }} />
            </div>
          </div>
        </div>

        <form className="tm-form" onSubmit={addTask}>
          <input
            type="text"
            className="tm-input"
            placeholder="Tulis tugas baru..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="Judul tugas baru"
          />
          <select
            className="tm-select"
            value={category}
            onChange={(e) => setCategory(e.target.value as TaskCategory)}
            aria-label="Kategori tugas"
          >
            <option value="Kerja">Kerja</option>
            <option value="Belajar">Belajar</option>
            <option value="Pribadi">Pribadi</option>
          </select>
          <select
            className="tm-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
            aria-label="Prioritas tugas"
          >
            <option value="Tinggi">Tinggi</option>
            <option value="Sedang">Sedang</option>
            <option value="Rendah">Rendah</option>
          </select>
          <button type="submit" className="tm-add-btn">
            + Tambah
          </button>
        </form>

        <div className="tm-toolbar">
          <div className="tm-tabs" role="tablist" aria-label="Filter status tugas">
            {(["Semua", "Aktif", "Selesai"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                className={filter === tab ? "tm-tab is-active" : "tm-tab"}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <input
            type="search"
            className="tm-search"
            placeholder="Cari tugas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Cari tugas"
          />
        </div>

        <ul className="tm-list">
          {visibleTasks.length === 0 ? (
            <li className="tm-empty">Belum ada tugas yang cocok.</li>
          ) : (
            visibleTasks.map((task) => (
              <li key={task.id} className={task.done ? "tm-item is-done" : "tm-item"}>
                <label className="tm-check-wrap">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span className="tm-item-title">{task.title}</span>
                </label>
                <div className="tm-item-meta">
                  <span className="tm-pill">{task.category}</span>
                  <span className={`tm-prio tm-prio-${task.priority.toLowerCase()}`}>{task.priority}</span>
                  <span className="tm-date">{task.createdAt}</span>
                  <button
                    type="button"
                    className="tm-del"
                    onClick={() => deleteTask(task.id)}
                    aria-label={`Hapus ${task.title}`}
                    title="Hapus"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>

        <footer className="tm-footer">
          <span>Tersimpan otomatis di browser (`localStorage`)</span>
          {stats.done > 0 && (
            <button type="button" className="tm-clear-btn" onClick={clearCompleted}>
              Hapus selesai ({stats.done})
            </button>
          )}
        </footer>
      </div>
    </div>
  )
}

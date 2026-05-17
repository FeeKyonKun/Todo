import { useState } from 'react'
import { useTodos } from './hooks/useTodos'
import { TodoItem } from './components/TodoItem'
import type { FilterType } from './types'

const FILTER_LABELS: Record<FilterType, string> = {
  all: 'すべて',
  active: '未完了',
  completed: '完了済み',
}

const EMPTY_MESSAGES: Record<FilterType, string> = {
  all: 'タスクはまだないぜ！',
  active: '未完了のタスクはないぜ！',
  completed: '完了済みのタスクはないぜ！',
}

export default function App() {
  const [input, setInput] = useState('')
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos()

  const handleAdd = () => {
    if (!input.trim()) return
    addTodo(input)
    setInput('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 flex items-start justify-center py-16 px-4">
      <div className="w-full max-w-lg">

        {/* Title */}
        <h1 className="text-center text-white text-6xl font-thin tracking-[0.4em] mb-10 select-none">
          TODO
        </h1>

        {/* Input card */}
        <div className="flex items-center gap-4 bg-white dark:bg-slate-800 rounded-xl shadow-2xl px-6 py-4 mb-2">
          <div className="w-6 h-6 rounded-full border-2 border-slate-300 dark:border-slate-600 flex-shrink-0" />
          <input
            type="text"
            placeholder="タスクを追加... (Enterで追加)"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            className="flex-1 text-lg text-slate-700 dark:text-slate-200 placeholder-slate-400 bg-transparent outline-none"
            autoFocus
          />
          {input.trim() && (
            <button
              onClick={handleAdd}
              className="text-purple-500 hover:text-purple-600 dark:text-purple-400 dark:hover:text-purple-300 transition-colors text-sm font-medium flex-shrink-0"
            >
              追加
            </button>
          )}
        </div>

        {/* List card */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl overflow-hidden">
          {todos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500">
              <span className="text-4xl mb-3 select-none">✦</span>
              <p className="text-sm">{EMPTY_MESSAGES[filter]}</p>
            </div>
          ) : (
            <ul>
              {todos.map((todo, i) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  isLast={i === todos.length - 1}
                  onToggle={() => toggleTodo(todo.id)}
                  onDelete={() => deleteTodo(todo.id)}
                  onEdit={text => editTodo(todo.id, text)}
                />
              ))}
            </ul>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-3 text-xs text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-700">
            <span className="min-w-[80px]">
              {activeCount} 件残り
            </span>
            <div className="flex items-center gap-1">
              {(Object.keys(FILTER_LABELS) as FilterType[]).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-md transition-colors font-medium ${
                    filter === f
                      ? 'text-purple-500 border border-purple-400 dark:text-purple-400 dark:border-purple-500'
                      : 'hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  {FILTER_LABELS[f]}
                </button>
              ))}
            </div>
            <div className="min-w-[80px] text-right">
              {completedCount > 0 && (
                <button
                  onClick={clearCompleted}
                  className="hover:text-red-400 dark:hover:text-red-400 transition-colors"
                >
                  完了を削除
                </button>
              )}
            </div>
          </div>
        </div>

        <p className="text-center text-slate-500 text-xs mt-4 select-none">
          ダブルクリックでタスクを編集できるぜ
        </p>
      </div>
    </div>
  )
}

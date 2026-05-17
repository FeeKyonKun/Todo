import { useState, useRef, useEffect } from 'react'
import type { Todo } from '../types'

interface Props {
  todo: Todo
  isLast: boolean
  onToggle: () => void
  onDelete: () => void
  onEdit: (text: string) => void
}

export function TodoItem({ todo, isLast, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [editing])

  const startEdit = () => {
    if (todo.completed) return
    setEditText(todo.text)
    setEditing(true)
  }

  const commitEdit = () => {
    setEditing(false)
    onEdit(editText)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') commitEdit()
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setEditing(false)
    }
  }

  return (
    <li
      className={`flex items-center px-6 py-4 group hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors animate-fade-slide-in ${
        !isLast ? 'border-b border-slate-100 dark:border-slate-700' : ''
      }`}
    >
      {/* Toggle checkbox */}
      <button
        onClick={onToggle}
        aria-label={todo.completed ? '未完了にする' : '完了にする'}
        className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 ${
          todo.completed
            ? 'bg-gradient-to-br from-purple-500 to-indigo-500 border-transparent'
            : 'border-slate-300 dark:border-slate-600 hover:border-purple-400'
        }`}
      >
        {todo.completed && (
          <svg
            className="w-3 h-3 text-white animate-check-in"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Text / edit input */}
      <div className="flex-1 mx-4 min-w-0">
        {editing ? (
          <input
            ref={inputRef}
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleKeyDown}
            className="w-full outline-none bg-transparent text-lg text-slate-700 dark:text-slate-200 border-b-2 border-purple-400"
          />
        ) : (
          <span
            onDoubleClick={startEdit}
            title={todo.completed ? undefined : 'ダブルクリックで編集'}
            className={`text-lg block truncate select-none ${
              todo.completed
                ? 'line-through text-slate-400 dark:text-slate-500'
                : 'text-slate-700 dark:text-slate-200 cursor-pointer'
            }`}
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* Delete button */}
      <button
        onClick={onDelete}
        aria-label="タスクを削除"
        className="opacity-0 group-hover:opacity-100 flex-shrink-0 w-6 h-6 flex items-center justify-center text-slate-400 hover:text-red-500 transition-all text-lg leading-none"
      >
        ✕
      </button>
    </li>
  )
}

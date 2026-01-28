import type { Shift } from '../types'
import { formatDate, formatTime, formatDuration } from '../utils/storage'

interface HistoryTableProps {
  shifts: Shift[]
  onEdit: (shift: Shift) => void
  onDelete: (shiftId: string) => void
}

export default function HistoryTable({ shifts, onEdit, onDelete }: HistoryTableProps) {
  if (shifts.length === 0) {
    return (
      <div className="text-center py-20 border border-dashed border-slate-200 rounded-sm">
        <p className="text-slate-400 font-serif italic text-sm">No records found in current archives.</p>
      </div>
    )
  }

  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  const monthShifts = shifts
    .filter(shift => {
      const shiftDate = new Date(shift.checkIn)
      return shiftDate.getMonth() === currentMonth && shiftDate.getFullYear() === currentYear
    })
    .sort((a, b) => new Date(b.checkIn).getTime() - new Date(a.checkIn).getTime())

  return (
    <div className="w-full space-y-4">
      {monthShifts.map((shift) => (
        <div 
          key={shift.id} 
          className="group relative border-b border-slate-100 pb-6 last:border-0"
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                {shift.employeeName}
              </h3>
              <p className="text-[11px] text-slate-400 uppercase tracking-widest font-medium">
                {formatDate(shift.checkIn)}
              </p>
            </div>
            
            {/* Elegant Actions: only visible on hover to keep it clean */}
            <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => onEdit(shift)}
                className="text-[10px] uppercase tracking-tighter text-slate-400 hover:text-navy-900 font-bold transition-colors"
              >
                Edit
              </button>
              <button 
                onClick={() => onDelete(shift.id)}
                className="text-[10px] uppercase tracking-tighter text-red-800 hover:text-red-600 font-bold transition-colors"
              >
                Remove
              </button>
            </div>
          </div>

          <div className="flex justify-between items-baseline">
            <div className="text-xs text-slate-600 font-mono tabular-nums">
              <span>{formatTime(shift.checkIn)}</span>
              {shift.checkOut ? (
                <span className="text-slate-300 mx-2">→</span>
              ) : null}
              {shift.checkOut && <span>{formatTime(shift.checkOut)}</span>}
            </div>

            {shift.checkOut ? (
              <span className="text-sm font-bold text-slate-900 tabular-nums">
                {formatDuration(shift.duration)}
              </span>
            ) : (
              <span className="text-[10px] uppercase tracking-widest font-bold text-navy-900 animate-pulse">
                Active Session
              </span>
            )}
          </div>

          {shift.note && (
            <div className="mt-3 pl-4 border-l border-slate-200">
              <p className="text-xs text-slate-500 font-serif italic leading-relaxed">
                {shift.note}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
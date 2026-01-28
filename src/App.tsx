import { useState, useEffect } from 'react'
import './App.css'
import Clock from './components/Clock'
import EmployeeSelector from './components/EmployeeSelector'
import ShiftButtons from './components/ShiftButtons'
import HistoryTable from './components/HistoryTable'
import EditShiftModal from './components/EditShiftModal'
import type { Shift, Employee } from './types'
import { loadShifts, saveShifts } from './utils/storage'

const EMPLOYEES: Employee[] = [
  { id: '1', name: 'Alice Johnson' },
  { id: '2', name: 'Bob Smith' },
  { id: '3', name: 'Carol White' },
  { id: '4', name: 'David Brown' },
  { id: '5', name: 'Emma Davis' },
]

export default function App() {
  const [shifts, setShifts] = useState<Shift[]>([])
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [currentNote, setCurrentNote] = useState('')
  const [editingShift, setEditingShift] = useState<Shift | null>(null)

  useEffect(() => {
    const savedShifts = loadShifts()
    setShifts(savedShifts)
  }, [])

  useEffect(() => {
    saveShifts(shifts)
  }, [shifts])

  const handleCheckIn = () => {
    if (!selectedEmployee) return
    const newShift: Shift = {
      id: Date.now().toString(),
      employeeId: selectedEmployee.id,
      employeeName: selectedEmployee.name,
      checkIn: new Date().toISOString(),
      checkOut: null,
      note: currentNote,
      duration: 0,
    }
    setShifts([...shifts, newShift])
    setCurrentNote('')
  }

  const handleCheckOut = () => {
    if (!selectedEmployee) return
    const updatedShifts = shifts.map(shift => {
      if (shift.employeeId === selectedEmployee.id && !shift.checkOut) {
        const checkOutTime = new Date().toISOString()
        const checkInTime = new Date(shift.checkIn)
        const duration = Math.floor(
          (new Date(checkOutTime).getTime() - checkInTime.getTime()) / 1000
        )
        return { ...shift, checkOut: checkOutTime, duration }
      }
      return shift
    })
    setShifts(updatedShifts)
    setCurrentNote('')
  }

  const handleEditShift = (updatedShift: Shift) => {
    setShifts(shifts.map(s => (s.id === updatedShift.id ? updatedShift : s)))
    setEditingShift(null)
  }

  const handleDeleteShift = (shiftId: string) => {
    setShifts(shifts.filter(s => s.id !== shiftId))
  }

  const currentShift = selectedEmployee
    ? (shifts.find(s => s.employeeId === selectedEmployee.id && !s.checkOut) ?? null)
    : null

  const labelStyle = "block text-[11px] uppercase tracking-[0.3em] font-bold text-slate-700 mb-2 border-l-2 border-slate-900 pl-3";

  return (
    <div className="h-screen bg-[#94a3b8] text-slate-900 p-4 md:p-6 overflow-hidden flex flex-col">
      <div className="max-w-6xl mx-auto w-full flex flex-col h-full">
        
        <header className="text-center mb-6 border-b border-slate-400 pb-4 pt-2">
          <h1 className="text-[12px] uppercase tracking-[0.5em] font-bold text-slate-800">
            Time Recording Station
          </h1>
          {/* Fixed the typo here: mt-3 adds a "drop" of space */}
          <p className="text-5xl font-serif italic text-slate-900 mt-3 tracking-normal">
            Shift Log
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-6 items-start flex-1 min-h-0">
          
          {/* Left Side */}
          <div className="lg:col-span-5 h-full">
            <section className="bg-white border border-slate-200 rounded-sm shadow-sm p-4 md:p-6">
              <div className="space-y-4">
                <Clock shift={currentShift} />
                
                <div className="border-t border-slate-50 pt-4">
                  <label className={labelStyle}>Name</label>
                  <EmployeeSelector
                    employees={EMPLOYEES}
                    selectedEmployee={selectedEmployee}
                    onSelect={setSelectedEmployee}
                  />
                </div>

                <div className="border-t border-slate-50 pt-4">
                  <label className={labelStyle}>Log Entry Note</label>
                  <textarea
                    value={currentNote}
                    onChange={(e) => setCurrentNote(e.target.value)}
                    className="w-full bg-stone-50 border border-slate-200 rounded-sm p-3 text-sm font-light text-slate-700 focus:outline-none focus:border-slate-400 focus:bg-white transition-all resize-none shadow-inner"
                    rows={2}
                    placeholder="Enter relevant details..."
                  />
                </div>

                <ShiftButtons
                  selectedEmployee={selectedEmployee}
                  isCheckedIn={!!currentShift}
                  onCheckIn={handleCheckIn}
                  onCheckOut={handleCheckOut}
                />
              </div>
            </section>
          </div>

          {/* Right Side */}
          <div className="lg:col-span-7 h-full min-h-0">
            <section className="bg-white border border-slate-200 rounded-sm shadow-sm p-6 flex flex-col h-full max-h-full">
              <div className="flex items-center justify-between mb-4 border-b border-slate-50 pb-3">
                <h2 className="text-[12px] uppercase tracking-[0.3em] font-bold text-slate-900">
                  Monthly Archives
                </h2>
                <span className="text-[12px] text-slate-500 font-serif italic tracking-wide">
                  Sorted by recent activity
                </span>
              </div>
              
              <div className="overflow-y-auto pr-2 custom-scrollbar flex-1">
                <HistoryTable
                  shifts={shifts}
                  onEdit={setEditingShift}
                  onDelete={handleDeleteShift}
                />
              </div>
            </section>
          </div>
        </div>
      </div>

      {editingShift && (
        <EditShiftModal
          shift={editingShift}
          employees={EMPLOYEES}
          onSave={handleEditShift}
          onCancel={() => setEditingShift(null)}
        />
      )}
    </div>
  )
}
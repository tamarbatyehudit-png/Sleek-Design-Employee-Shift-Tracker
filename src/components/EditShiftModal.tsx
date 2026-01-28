import type { Shift, Employee } from '../types'

interface EditShiftModalProps {
  shift: Shift
  employees: Employee[]
  onSave: (shift: Shift) => void
  onCancel: () => void
}

export default function EditShiftModal({
  shift,
  employees,
  onSave,
  onCancel,
}: EditShiftModalProps) {
  const employee = employees.find(e => e.id === shift.employeeId)
  const checkInDate = new Date(shift.checkIn).toISOString().slice(0, 16)
  const checkOutDate = shift.checkOut
    ? new Date(shift.checkOut).toISOString().slice(0, 16)
    : ''

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const updatedShift: Shift = {
      ...shift,
      checkIn: new Date(formData.get('checkIn') as string).toISOString(),
      checkOut: formData.get('checkOut')
        ? new Date(formData.get('checkOut') as string).toISOString()
        : null,
      note: (formData.get('note') as string) || '',
    }

    if (updatedShift.checkOut) {
      const duration = Math.floor(
        (new Date(updatedShift.checkOut).getTime() -
          new Date(updatedShift.checkIn).getTime()) /
          1000
      )
      updatedShift.duration = duration
    }

    onSave(updatedShift)
  }

  // Common dainty label style
  const labelStyle = "block text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mb-2"
  // Common input style
  const inputStyle = "w-full bg-white border border-slate-200 rounded-sm px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-slate-900 transition-colors font-light"

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center p-6 z-50">
      <div className="bg-white rounded-sm shadow-xl max-w-md w-full border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-50">
          <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-900">Edit Shift Record</h2>
        </div>

        <form onSubmit={handleSave} className="p-8 space-y-6">
          {/* Employee - Read Only */}
          <div>
            <label className={labelStyle}>Employee</label>
            <div className="text-sm font-medium text-slate-800 pb-2 border-b border-slate-100">
              {employee?.name || 'Unknown'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelStyle}>Check In</label>
              <input
                type="datetime-local"
                name="checkIn"
                defaultValue={checkInDate}
                className={inputStyle}
              />
            </div>
            <div>
              <label className={labelStyle}>Check Out</label>
              <input
                type="datetime-local"
                name="checkOut"
                defaultValue={checkOutDate}
                className={inputStyle}
              />
            </div>
          </div>

          <div>
            <label className={labelStyle}>Notes</label>
            <textarea
              name="note"
              defaultValue={shift.note}
              className={`${inputStyle} resize-none h-24`}
              placeholder="Enter shift details..."
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-3 text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 hover:text-slate-600 transition-colors"
            >
              Discard
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-6 bg-slate-900 text-white rounded-sm text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-slate-800 transition-colors shadow-sm"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
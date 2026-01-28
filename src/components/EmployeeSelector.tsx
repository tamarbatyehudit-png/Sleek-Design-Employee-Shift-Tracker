import type { Employee } from '../types'

interface EmployeeSelectorProps {
  employees: Employee[]
  selectedEmployee: Employee | null
  onSelect: (employee: Employee | null) => void
}

export default function EmployeeSelector({
  employees,
  selectedEmployee,
  onSelect,
}: EmployeeSelectorProps) {
  return (
    <div className="w-full group">
      <div className="relative">
        <select
          value={selectedEmployee?.id || ''}
          onChange={(e) => {
            const employee = employees.find((emp) => emp.id === e.target.value)
            onSelect(employee || null)
          }}
          className="w-full bg-stone-50 border border-slate-200 text-slate-800 text-sm rounded-sm py-4 px-5 appearance-none focus:outline-none focus:border-navy-900 focus:ring-1 focus:ring-slate-900 transition-all cursor-pointer font-light tracking-wide"
        >
          <option value="" disabled className="text-slate-400">
            Select Name...
          </option>
          {employees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.name}
            </option>
          ))}
        </select>
        
        {/* Custom Chevron - refined and thin */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      
    
      {/* Refined support text - slightly larger and darker */}
<p className="mt-3 text-[12px] text-slate-500 italic font-serif tracking-wide leading-relaxed">
  Please ensure the correct profile is selected before recording.
</p>
      
    </div>
  )
}
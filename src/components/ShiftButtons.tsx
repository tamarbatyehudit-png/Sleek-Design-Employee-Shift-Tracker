interface ShiftButtonsProps {
  selectedEmployee: any
  isCheckedIn: boolean
  onCheckIn: () => void
  onCheckOut: () => void
}

export default function ShiftButtons({
  selectedEmployee,
  isCheckedIn,
  onCheckIn,
  onCheckOut,
}: ShiftButtonsProps) {
  const isDisabled = !selectedEmployee;

  // Base style for both buttons
  const baseBtn = "w-full py-4 text-[11px] uppercase tracking-[0.3em] font-bold transition-all duration-300 rounded-sm border";

  return (
    <div className="flex flex-col gap-4 pt-4">
      {!isCheckedIn ? (
        <button
          onClick={onCheckIn}
          disabled={isDisabled}
          className={`${baseBtn} ${
            isDisabled 
              ? "bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed" 
              : "bg-slate-900 border-slate-900 text-white hover:bg-slate-800 hover:shadow-md active:translate-y-px"
          }`}
        >
          Commence Session
        </button>
      ) : (
        <button
          onClick={onCheckOut}
          className={`${baseBtn} bg-white border-slate-900 text-slate-900 hover:bg-slate-50 hover:shadow-sm active:translate-y-px`}
        >
          Conclude & Archive
        </button>
      )}


{isDisabled && (
  <p className="text-center text-[12px] text-slate-500 font-serif italic tracking-wide mt-2">
    Please select a name above to enable session recording.
  </p>
)}
      
    </div>
  );
}
import { useState, useEffect } from 'react'
import { formatDuration } from '../utils/storage'
import type { Shift } from '../types'

interface ClockProps {
  shift: Shift | null
}

export default function Clock({ shift }: ClockProps) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const elapsedSeconds = shift
    ? Math.floor((now.getTime() - new Date(shift.checkIn).getTime()) / 1000)
    : 0

  return (
    <div className="flex flex-col items-center w-full">
      {/* Editorial Clock Section */}
      <div className="mb-2 w-full flex flex-col items-center">
        <label className="text-[10px] uppercase tracking-[0.4em] text-slate-400 font-bold mb-2">
          Local Time
        </label>
        
        {/* Fixed container to prevent the time from jumping when seconds change */}
        <div className="relative flex items-baseline justify-center w-full max-w-[400px]">
          <span className="text-5xl font-light tracking-tight text-slate-900 tabular-nums">
            {now.toLocaleTimeString('en-US', { 
              hour12: true, 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </span>

          {/* Absolute positioning keeps seconds from pushing the main clock around */}
          <span className="absolute left-[calc(50%+100px)] text-sm text-slate-400 font-serif italic border-l border-slate-200 pl-3 tabular-nums">
            {now.toLocaleTimeString('en-US', { second: '2-digit' })}
          </span>
        </div>
      </div>

      {/* Session Monitor Section - Tightened for better screen fit */}
      <div className={`transition-all duration-1000 ${shift ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-10'}`}>
        <div className={`inline-block px-10 py-4 border rounded-sm transition-all duration-500 ${
          shift 
            ? 'border-slate-800 bg-slate-900 text-white shadow-lg' 
            : 'border-slate-100 bg-transparent text-slate-200'
        }`}>
          <label className="text-[9px] uppercase tracking-[0.3em] font-bold block mb-2 opacity-70">
            {shift ? 'Recording Session' : 'System Standby'}
          </label>
          <div className="text-3xl font-mono tracking-widest tabular-nums">
            {shift ? formatDuration(elapsedSeconds) : '00:00:00'}
          </div>
        </div>
      </div>
    </div>
  )
}
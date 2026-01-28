export interface Employee {
  id: string
  name: string
}

export interface Shift {
  id: string
  employeeId: string
  employeeName: string
  checkIn: string
  checkOut: string | null
  note: string
  duration: number
}

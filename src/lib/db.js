const LS_MACHINES = 'rh_machines'
const LS_RECORDS = 'rh_records'

export function loadMachines(){
  try{ return JSON.parse(localStorage.getItem(LS_MACHINES)) || [] }catch(e){return []}
}
export function saveMachines(list){ localStorage.setItem(LS_MACHINES, JSON.stringify(list)) }

export function loadRecords(){
  try{ return JSON.parse(localStorage.getItem(LS_RECORDS)) || [] }catch(e){return []}
}
export function saveRecords(list){ localStorage.setItem(LS_RECORDS, JSON.stringify(list)) }

export function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,8) }

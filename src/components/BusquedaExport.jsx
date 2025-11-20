import React, {useState,useEffect} from 'react'
import { loadRecords, loadMachines } from '../lib/db'
import { exportToXlsx } from '../lib/excel-export'

export default function BusquedaExport(){
  const machines = loadMachines()
  const [records,setRecords] = useState(loadRecords())
  const [qMachine,setQMachine] = useState('')
  const [from,setFrom] = useState('')
  const [to,setTo] = useState('')
  const [filtered,setFiltered] = useState([])

  useEffect(()=> runFilter(), [records])

  function runFilter(){
    let res = loadRecords()
    if(qMachine) res = res.filter(r=> r.machineId===qMachine)
    if(from) res = res.filter(r=> r.fecha >= from)
    if(to) res = res.filter(r=> r.fecha <= to)
    setFiltered(res)
  }

  function computeTotal(){
    return filtered.reduce((s,r)=>{
      const m = (Number(r.horaMananaFin||0)-Number(r.horaMananaInicio||0)) + (Number(r.horaTardeFin||0)-Number(r.horaTardeInicio||0))
      return s + Math.max(0,m)
    },0).toFixed(2)
  }

  function doExport(){
    const meta = { from, to, machineName: machines.find(x=>x.id===qMachine)?.name || 'Todas', totalHours: computeTotal() }
    exportToXlsx(filtered, machines, meta)
  }

  return (
    <div className="container">
      <div className="card">
        <h3>Búsqueda y Export</h3>
        <div className="grid cols-2">
          <div>
            <label className="small">Maquinaria</label>
            <select className="input" value={qMachine} onChange={e=>setQMachine(e.target.value)}>
              <option value="">--Todas--</option>
              {machines.map(m=> <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
            <label className="small">Desde</label>
            <input className="input" type="date" value={from} onChange={e=>setFrom(e.target.value)} />
            <label className="small">Hasta</label>
            <input className="input" type="date" value={to} onChange={e=>setTo(e.target.value)} />
            <div style={{marginTop:10}}>
              <button className="btn" onClick={runFilter}>Filtrar</button>
              <button className="btn-ghost" onClick={()=>{ setQMachine(''); setFrom(''); setTo(''); setFiltered(loadRecords())}}>Limpiar</button>
              <button className="btn" onClick={doExport}>Exportar Excel</button>
            </div>
          </div>

          <div>
            <h4>Resumen</h4>
            <div className="small">Registros: {filtered.length}</div>
            <div className="small">Total horas (filtro): {computeTotal()}</div>
            <div style={{marginTop:12}}>
              <table className="table">
                <thead><tr><th>Fecha</th><th>Máquina</th><th>Total h</th></tr></thead>
                <tbody>
                  {filtered.map(r=> (
                    <tr key={r.id}><td>{r.fecha}</td><td>{machines.find(m=>m.id===r.machineId)?.name||''}</td><td>{((Number(r.horaMananaFin||0)-Number(r.horaMananaInicio||0)) + (Number(r.horaTardeFin||0)-Number(r.horaTardeInicio||0))).toFixed(2)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

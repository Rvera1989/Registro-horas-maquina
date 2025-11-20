import React, {useState, useEffect, useRef} from 'react'
import { loadMachines, saveRecords, loadRecords, uid } from '../lib/db'
import { resizeImageFile } from '../lib/image-utils'

export default function Ingreso({onSaved}){
  const machines = loadMachines()
  const [date, setDate] = useState(new Date().toISOString().slice(0,10))
  const [machineId, setMachineId] = useState(machines[0]?.id||'')
  const [tipo,setTipo] = useState('normal')

  const [horaMananaInicio,setHoraMananaInicio] = useState('07:00')
  const [horaMananaFin,setHoraMananaFin] = useState('11:30')
  const [horaTardeInicio,setHoraTardeInicio] = useState('13:00')
  const [horaTardeFin,setHoraTardeFin] = useState('17:30')

  const [obs,setObs] = useState('')
  const [imgs,setImgs] = useState([])
  const fileRef = useRef(null)

  async function handleFiles(files){
    const arr = Array.from(files).slice(0, 4 - imgs.length)
    const resized = await Promise.all(arr.map(f=> resizeImageFile(f,800,0.6)))
    setImgs(s=>[...s,...resized].slice(0,4))
  }

  function computeHours(){
    function hToNum(h){ if(!h) return 0; const [hh,mm]=h.split(':').map(Number); return hh + mm/60 }
    const m = Math.max(0, hToNum(horaMananaFin) - hToNum(horaMananaInicio))
    const t = Math.max(0, hToNum(horaTardeFin) - hToNum(horaTardeInicio))
    return {m: +m.toFixed(2), t: +t.toFixed(2), total: +(m+t).toFixed(2)}
  }

  function save(){
    if(!machineId){ alert('Selecciona una máquina'); return }
    const records = loadRecords()
    const r = {
      id: uid(), fecha: date, machineId, tipo, horaMananaInicio, horaMananaFin, horaTardeInicio, horaTardeFin, obs, fotos: imgs, createdAt: new Date().toISOString()
    }
    records.unshift(r)
    saveRecords(records)
    setImgs([])
    if(fileRef.current) fileRef.current.value = null
    onSaved && onSaved()
    alert('Registro guardado')
  }

  const hours = computeHours()

  return (
    <div className="container">
      <div className="card">
        <h3>Ingreso de registro</h3>
        <div className="grid cols-2">
          <div>
            <label className="small">Fecha</label>
            <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} />

            <label className="small">Maquinaria</label>
            <select className="input" value={machineId} onChange={e=>setMachineId(e.target.value)}>
              <option value="">-- Seleccionar --</option>
              {machines.map(m=> <option key={m.id} value={m.id}>{m.name} — {m.matricula}</option>)}
            </select>

            <label className="small">Tipo</label>
            <select className="input" value={tipo} onChange={e=>setTipo(e.target.value)}>
              <option value="normal">Normal</option>
              <option value="mantenimiento">Mantenimiento</option>
            </select>

            <label className="small">Horas mañana — Inicio</label>
            <input className="input" type="time" value={horaMananaInicio} onChange={e=>setHoraMananaInicio(e.target.value)} />
            <label className="small">Horas mañana — Fin</label>
            <input className="input" type="time" value={horaMananaFin} onChange={e=>setHoraMananaFin(e.target.value)} />

            <label className="small">Horas tarde — Inicio</label>
            <input className="input" type="time" value={horaTardeInicio} onChange={e=>setHoraTardeInicio(e.target.value)} />
            <label className="small">Horas tarde — Fin</label>
            <input className="input" type="time" value={horaTardeFin} onChange={e=>setHoraTardeFin(e.target.value)} />

            <label className="small">Observaciones</label>
            <textarea className="input" rows={3} value={obs} onChange={e=>setObs(e.target.value)} />

            <label className="small">Fotos (máx 4) — Solo app</label>
            <input ref={fileRef} className="input" type="file" accept="image/*" multiple onChange={e=>handleFiles(e.target.files)} />

            <div style={{marginTop:10}}>
              <button className="btn" onClick={save}>Guardar</button>
            </div>
          </div>

          <div>
            <div className="card">
              <h4>Previsualización</h4>
              <div className="small">Fecha: {date}</div>
              <div className="small">Maquina: {machines.find(m=>m.id===machineId)?.name || '-'}</div>
              <div className="small">Horas mañana: {hours.m} — Tarde: {hours.t} — Total: {hours.total}</div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginTop:8}}>
                {imgs.map((d,i)=> <img key={i} className="preview-img" src={d} alt={`f${i}`} />)}
              </div>
            </div>

            <div style={{marginTop:12}} className="card">
              <h4>Registros recientes</h4>
              {loadRecords().slice(0,8).map(r=> (
                <div key={r.id} style={{padding:8,borderBottom:'1px solid rgba(255,255,255,0.02)'}}>
                  <div className="small">{r.fecha} — {machines.find(m=>m.id===r.machineId)?.name||'--'}</div>
                  <div className="small">Total: {((Number(r.horaMananaFin||0)-Number(r.horaMananaInicio||0)) + (Number(r.horaTardeFin||0)-Number(r.horaTardeInicio||0))).toFixed(2)} h</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

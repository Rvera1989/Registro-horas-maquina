import React, {useState} from 'react'
import { loadMachines, saveMachines, uid } from '../lib/db'

export default function Maquinas(){
  const [list,setList] = useState(loadMachines())
  const [name,setName]=useState('')
  const [mat,setMat]=useState('')
  const [chofer,setChofer]=useState('')
  const [marca,setMarca]=useState('')

  function add(){
    if(!name) return alert('Nombre requerido')
    const m = { id: uid(), name, matricula: mat, chofer, marca }
    const next = [m,...list]
    setList(next); saveMachines(next)
    setName(''); setMat(''); setChofer(''); setMarca('')
  }

  function remove(id){ if(!confirm('Eliminar?')) return; const next = list.filter(x=>x.id!==id); setList(next); saveMachines(next) }

  return (
    <div className="container">
      <div className="card">
        <h3>Control de Maquinas</h3>
        <div className="grid cols-2">
          <div>
            <label className="small">Nombre</label>
            <input className="input" value={name} onChange={e=>setName(e.target.value)} />
            <label className="small">Matrícula</label>
            <input className="input" value={mat} onChange={e=>setMat(e.target.value)} />
            <label className="small">Chofer</label>
            <input className="input" value={chofer} onChange={e=>setChofer(e.target.value)} />
            <label className="small">Marca</label>
            <input className="input" value={marca} onChange={e=>setMarca(e.target.value)} />
            <div style={{marginTop:10}}><button className="btn" onClick={add}>Agregar</button></div>
          </div>

          <div>
            <h4>Registradas</h4>
            {list.map(m=> (
              <div key={m.id} style={{padding:8,borderBottom:'1px solid rgba(255,255,255,0.02)'}}>
                <div className="small">{m.name}</div>
                <div className="small">{m.matricula} — {m.chofer} — {m.marca}</div>
                <div style={{marginTop:6}}><button className="btn-ghost" onClick={()=>remove(m.id)}>Eliminar</button></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

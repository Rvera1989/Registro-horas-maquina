import React, {useState} from 'react'
import Ingreso from './components/Ingreso'
import Maquinas from './components/Maquinas'
import BusquedaExport from './components/BusquedaExport'

export default function App(){
  const [page,setPage] = useState('ingreso')
  function onSaved(){ /* optional: force rerender */ }
  return (
    <div>
      <header className="header">
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <div style={{fontWeight:700}}>Registro-horas-maquina</div>
          <nav style={{display:'flex',gap:6}}>
            <button className="btn-ghost" onClick={()=>setPage('ingreso')}>Ingreso</button>
            <button className="btn-ghost" onClick={()=>setPage('maquinas')}>Maquinas</button>
            <button className="btn-ghost" onClick={()=>setPage('busqueda')}>Busqueda</button>
          </nav>
        </div>
        <div className="small">PWA — Offline</div>
      </header>

      <main className="container">
        {page==='ingreso' && <Ingreso onSaved={onSaved} />}
        {page==='maquinas' && <Maquinas />}
        {page==='busqueda' && <BusquedaExport />}
      </main>
    </div>
  )
}

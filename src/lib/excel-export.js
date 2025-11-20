import * as XLSX from 'xlsx'

export function exportToXlsx(filteredRecords, machines, meta){
  const header = ['Fecha','Maquinaria','Matricula','Chofer','Marca','Tipo','Horas mañana','Horas tarde','Total horas','Observacion','Creado']
  const rows = filteredRecords.map(r=>{
    const m = machines.find(x=>x.id===r.machineId) || {}
    const total = ((Number(r.horaMananaFin || 0) - Number(r.horaMananaInicio || 0)) + (Number(r.horaTardeFin || 0) - Number(r.horaTardeInicio || 0)))
    return [r.fecha, m.name||'', m.matricula||'', m.chofer||'', m.marca||'', r.tipo||'', r.horaMananaInicio||'', r.horaMananaFin||'', total, r.obs||'', r.createdAt||'']
  })

  const wb = XLSX.utils.book_new()
  const summaryData = [ ['Resumen'], ['Máquina', meta.machineName||'Todas'], ['Desde', meta.from||''], ['Hasta', meta.to||''], ['Total horas', meta.totalHours||0] ]
  const wsSummary = XLSX.utils.aoa_to_sheet(summaryData)
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Resumen')

  const ws = XLSX.utils.aoa_to_sheet([header, ...rows])
  XLSX.utils.book_append_sheet(wb, ws, 'Registros')

  const wbout = XLSX.write(wb, {bookType:'xlsx', type:'array'})
  const blob = new Blob([wbout], {type:'application/octet-stream'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `registros_${meta.from||'all'}_${meta.to||'all'}.xlsx`
  a.click()
  URL.revokeObjectURL(url)
}

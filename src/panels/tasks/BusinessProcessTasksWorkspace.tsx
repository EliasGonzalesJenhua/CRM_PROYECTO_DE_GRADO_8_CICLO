import { useState } from 'react'
import { ChevronDown, Download, Filter, Plus, Search, Settings } from 'lucide-react'
import './BusinessProcessTasksWorkspace.css'

export default function BusinessProcessTasksWorkspace({onBack}:{onBack:()=>void}) {
  const [tab,setTab]=useState<'Mi'|'Todo'|'Archivo'>('Mi')
  const [search,setSearch]=useState('')
  const [showFilter,setShowFilter]=useState(false)
  const [createdBy,setCreatedBy]=useState('')
  return <main className="business-process-tasks"><header><div><h1>Tareas del proceso empresarial</h1><nav>{(['Mi','Todo','Archivo'] as const).map(item=><button key={item} className={tab===item?'active':''} onClick={()=>setTab(item)}>{item}</button>)}</nav></div><button className="business-process-tasks-back" onClick={onBack}>Volver a tareas</button></header><div className="business-process-tasks-toolbar"><label><input value={search} onChange={event=>setSearch(event.target.value)} placeholder="Buscar"/><Search size={16}/></label><button className="business-process-task-filter" onClick={()=>setShowFilter(value=>!value)}><Filter size={15}/>Defecto　×</button>{tab!=='Mi'&&<button onClick={()=>setShowFilter(value=>!value)}>Responsable</button>}<button onClick={()=>setShowFilter(value=>!value)}>Proceso de negocio</button><button onClick={()=>setShowFilter(value=>!value)}>¿Por quién fue creado?</button>{showFilter&&<select aria-label="Filtrar por creador" value={createdBy} onChange={event=>setCreatedBy(event.target.value)}><option value="">Todos</option><option value="Eleyas">Eleyas</option></select>}<button className="business-process-task-add" aria-label="Añadir filtro" onClick={()=>setShowFilter(value=>!value)}><Plus size={19}/></button><span/><button aria-label="Descargar tareas" title="Descargar"><Download size={17}/></button><button aria-label="Configurar tabla" title="Configurar tabla"><Settings size={17}/></button></div><div className="business-process-tasks-table"><table><thead><tr><th>Descripción</th><th>El proceso de ejecución</th><th>Ejercicio</th><th>Fecha de inicio <ChevronDown size={12}/></th></tr></thead><tbody><tr><td colSpan={4}>No se encontraron resultados</td></tr></tbody></table></div></main>
}

import { useMemo, useState } from 'react'
import { Activity, Building, CheckSquare, ChevronRight, CircleDollarSign, ContactRound, Filter, Plus, Search, Settings, Users } from 'lucide-react'
import CRMActivities from './CRMActivities'
import CRMAccounts from './CRMAccounts'
import CRMReports from './CRMReports'
import './CRMWorkspace.css'

type CRMSection = 'Oportunidades' | 'Actividades' | 'Empresas' | 'Contactos' | 'Todas las cuentas' | 'Informes'
type Opportunity = { id: number; name: string; company: string; contact: string; origin: string; amount: number; stage: string; status: 'Activo' | 'Archivada'; tag: string }
const sections: { name: CRMSection; icon: typeof Activity }[] = [
  { name: 'Oportunidades', icon: ContactRound }, { name: 'Actividades', icon: CheckSquare },
  { name: 'Empresas', icon: Building }, { name: 'Contactos', icon: Users }, { name: 'Todas las cuentas', icon: CircleDollarSign },
]
const initialOpportunities: Opportunity[] = [
  { id: 1, name: 'Construcción de viviendas personalizadas', company: '', contact: 'Eddie Conley', origin: 'Seminario web', amount: 250000, stage: 'Nuevo', status: 'Activo', tag: 'residencial' },
  { id: 2, name: 'Plan de mejoras para inquilinos', company: '', contact: 'Luis Sánchez', origin: 'Sitio web', amount: 40000, stage: 'Calificación', status: 'Activo', tag: 'comercial' },
  { id: 3, name: 'Construcción de bodegas', company: 'Granos Dorados Agroindustria', contact: 'Ellen Knight', origin: 'Correo electrónico', amount: 38000, stage: 'Estimación', status: 'Activo', tag: 'comercial' },
  { id: 4, name: 'Remodelación de oficinas', company: 'Grupo Almedina', contact: '', origin: 'Referencia de empleado', amount: 40000, stage: 'Propuesta', status: 'Activo', tag: 'comercial' },
]
const stages = [
  { name: 'Nuevo', color: '#315df5' }, { name: 'Calificación', color: '#bd35d5' },
  { name: 'Estimación', color: '#ffad00' }, { name: 'Propuesta', color: '#20a45a' },
]
const money = (amount: number) => `S/ ${amount.toLocaleString('es-PE')}`

export default function CRMWorkspace({ onNotify, initialSection }: { onNotify: (message: string) => void; initialSection?: CRMSection }) {
  const [section, setSection] = useState<CRMSection>(initialSection ?? 'Oportunidades')
  const [leadView, setLeadView] = useState('Tablero Kanban')
  const [query, setQuery] = useState('')
  const [pipeline, setPipeline] = useState('Embudo de ventas')
  const [showFilters, setShowFilters] = useState(false)
  const [stageFilter, setStageFilter] = useState('Todas')
  const [opportunities, setOpportunities] = useState(initialOpportunities)
  const filteredOpportunities = useMemo(() => opportunities.filter((item) =>
    (leadView === 'Tablero Kanban' || leadView === 'Activo' ? item.status === 'Activo' : leadView === 'Archivadas' ? item.status === 'Archivada' : true) &&
    (stageFilter === 'Todas' || item.stage === stageFilter) &&
    `${item.name} ${item.company} ${item.contact} ${item.stage}`.toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es'))), [opportunities, leadView, query, stageFilter])
  const changeStatus = (id: number) => setOpportunities((items) => items.map((item) => item.id === id ? { ...item, status: item.status === 'Activo' ? 'Archivada' : 'Activo' } : item))

  return <div className={`crm-workspace ${section === 'Informes' ? 'crm-reports-full' : ''}`}>
    {section !== 'Informes' && <aside className="crm-module-panel">
      <h2>CRM</h2>
      <nav aria-label="Secciones de CRM">
        {sections.map(({ name, icon: Icon }) => <button key={name} className={section === name ? 'crm-module-active' : ''} aria-current={section === name ? 'page' : undefined} onClick={() => { setSection(name); setQuery('') }}><Icon size={17} /><span>{name}</span>{(name === 'Empresas' || name === 'Contactos') && <Plus className="crm-module-plus" size={15} onClick={(event) => { event.stopPropagation(); setSection(name === 'Contactos' ? 'Contactos' : 'Empresas'); setQuery('') }} />}</button>)}
      </nav>
      <div className="crm-panel-footer"><button onClick={() => setSection('Informes')}><Activity size={17} />Informe<ChevronRight size={15} /></button><button onClick={() => onNotify('Automatizaciones de CRM')}><Settings size={17} />Automatizaciones<ChevronRight size={15} /></button><button onClick={() => onNotify('Ajustes de CRM')}><Settings size={17} />Ajustes<ChevronRight size={15} /></button></div>
    </aside>}
    <section className="crm-content">
      {section === 'Oportunidades' && <header className="crm-content-header"><h1>Oportunidades</h1><div className="crm-opportunity-top-actions"><label className="crm-pipeline-select"><select aria-label="Seleccionar pipeline" value={pipeline} onChange={(event) => setPipeline(event.target.value)}><option>Embudo de ventas</option><option>Ventas corporativas</option><option>Alianzas</option></select></label><button className="crm-create-button" onClick={() => onNotify('Nueva oportunidad')}>Crear</button><button className="crm-secondary-action" onClick={() => onNotify('Integraciones de CRM')}>Integraciones⌄</button><button className="crm-secondary-action" onClick={() => onNotify('Automatizaciones de CRM')}>Automatizaciones</button><button className="crm-header-icon" aria-label="Ajustes" onClick={() => onNotify('Ajustes de CRM')}><Settings size={19} /></button><button className="crm-header-icon" aria-label="Más opciones" onClick={() => onNotify('Más opciones de oportunidades')}>⋮</button></div></header>}

      {section === 'Oportunidades' && <>
        <nav className="crm-lead-tabs" aria-label="Vistas de oportunidades">{['Tablero Kanban', 'Activo', 'Archivadas', 'Todas las oportunidades'].map((view) => <button key={view} className={leadView === view ? 'active' : ''} onClick={() => { setLeadView(view); setQuery(''); setStageFilter('Todas') }}>{view}</button>)}</nav>
        {leadView !== 'Archivadas' && <div className="crm-filter-bar"><label className="crm-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar" /></label><button className={showFilters ? 'selected' : ''} aria-label="Filtros" onClick={() => setShowFilters((shown) => !shown)}><Filter size={15} /></button>{leadView === 'Tablero Kanban' && <><button className="crm-filter-chip active" onClick={() => setQuery('')}>Defecto ×</button><button className="crm-filter-chip" onClick={() => setQuery('Seminario web')}>Origen</button><button className="crm-filter-chip" onClick={() => setShowFilters(true)}>Etapa del pipeline de ventas</button><button className="crm-filter-chip" onClick={() => setQuery('')}>Responsable</button><button className="crm-filter-add" aria-label="Agregar filtro" onClick={() => setShowFilters(true)}><Plus size={19} /></button></>}<span className="crm-filter-count">{filteredOpportunities.length} oportunidades</span></div>}
        {showFilters && leadView !== 'Archivadas' && <div className="crm-filter-fields"><label>Etapa<select value={stageFilter} onChange={(event) => setStageFilter(event.target.value)}><option>Todas</option>{stages.map((stage) => <option key={stage.name}>{stage.name}</option>)}</select></label><p>Busca por nombre, empresa o contacto.</p></div>}
        {leadView === 'Tablero Kanban' && <><div className="crm-saved-filters"><button>🔵 Actividades de hoy</button><button>🟠 Sin actividades</button><button>🔴 Actividades atrasadas</button></div><div className="crm-pipeline-board">{stages.map((stage) => { const items = filteredOpportunities.filter((item) => item.stage === stage.name); return <article className="crm-stage" key={stage.name} style={{ '--stage-color': stage.color } as React.CSSProperties}><header><span>{stage.name}</span><small>{items.length} Oportunidad{items.length === 1 ? '' : 'es'}<br />{money(items.reduce((sum, item) => sum + item.amount, 0))}</small></header>{items.map((item) => <article className="crm-opportunity" key={item.id}><strong>{item.name}</strong>{item.company && <span className="crm-opportunity-company">{item.company}</span>}{item.contact && <span className="crm-opportunity-contact">{item.contact}</span>}<span>{money(item.amount)}</span><span className="crm-opportunity-tag">{item.tag}</span><div className="crm-opportunity-dates">◉　<span>Comenzar<br /><b>11.29</b></span>　›　<span>Fecha límite<br /><b>12.29</b></span></div>{item.id === 1 || item.id === 4 ? <a href="#actividad" onClick={(event) => { event.preventDefault(); onNotify(`Actividades de ${item.name}`) }}>Actividades de hoy</a> : null}<button className="crm-card-archive" onClick={() => changeStatus(item.id)}>{item.status === 'Activo' ? 'Archivar' : 'Restaurar'}</button></article>)}<button className="crm-stage-add" onClick={() => onNotify(`Crear oportunidad en ${stage.name}`)}><Plus size={14} />Crear oportunidad</button></article> })}</div></>}
        {leadView === 'Archivadas' && <div className="crm-archive-empty"><h2>Archivo de transacciones</h2><p>Aquí puedes ver todas las oportunidades cerradas ganadas y perdidas. Siempre puedes reabrir cualquier oportunidad cerrada.</p>{filteredOpportunities.map((item) => <div key={item.id}>{item.name}<button onClick={() => changeStatus(item.id)}>Reabrir</button></div>)}</div>}
        {(leadView === 'Activo' || leadView === 'Todas las oportunidades') && <div className="crm-table-wrap crm-opportunity-table"><table><thead><tr>{(leadView === 'Activo' ? ['Seleccionar', 'Creado', 'Nombre', 'Origen', 'Presupuesto', 'Etapa del pipeline de ventas', 'Contactos', 'Empresa', 'Responsable', 'Seguidores'] : ['Seleccionar', 'Nombre', 'Creado', 'Presupuesto', 'Etapa del pipeline de ventas', 'Contactos', 'Empresa', 'Responsable', 'Seguidores', 'Motivo de la denegación']).map((title) => <th key={title}>{title}</th>)}</tr></thead><tbody>{filteredOpportunities.map((item) => <tr key={item.id}><td><input type="checkbox" aria-label={`Seleccionar ${item.name}`} /></td>{leadView === 'Activo' ? <><td>11.29.2026<br />09:50 am</td><td><strong>{item.name}</strong></td><td>{item.origin}</td><td>{money(item.amount)}</td></> : <><td><strong>{item.name}</strong></td><td>11.29.2026<br />09:50 am</td><td>{money(item.amount)}</td></>}<td><span className="crm-stage-progress"><i style={{ width: `${(stages.findIndex((stage) => stage.name === item.stage) + 1) * 25}%` }} /></span><small>{item.stage}</small></td><td>{item.contact}</td><td>{item.company}</td><td>◉　No definido</td><td>◉　No definido</td>{leadView === 'Todas las oportunidades' && <td>—</td>}</tr>)}</tbody></table>{filteredOpportunities.length === 0 && <p className="crm-no-results">No se encontraron oportunidades.</p>}<footer><span>1–{filteredOpportunities.length} / {filteredOpportunities.length}</span><select aria-label="Filas por página"><option>20</option><option>50</option></select></footer></div>}
      </>}

      {section === 'Actividades' && <CRMActivities onNotify={onNotify} />}
      {(section === 'Empresas' || section === 'Todas las cuentas') && <CRMAccounts onNotify={onNotify} initialTab={section === 'Empresas' ? 'Empresas' : 'Todo'} />}
      {section === 'Contactos' && <CRMAccounts onNotify={onNotify} initialTab="Contactos" />}
      {section === 'Informes' && <CRMReports onNotify={onNotify} />}
    </section>
  </div>
}

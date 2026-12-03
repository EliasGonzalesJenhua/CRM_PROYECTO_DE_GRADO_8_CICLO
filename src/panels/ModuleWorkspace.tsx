import { useMemo, useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import projects from './projects/content'
import groups from './groups/content'
import knowledge from './knowledge/content'
import team from './team/content'
import finance from './finance/content'
import businessProcesses from './business-processes/content'
import documents from './documents/content'
import ProjectWorkspace from './projects/ProjectWorkspace'
import GroupsWorkspace from './groups/GroupsWorkspace'
import TeamWorkspace from './team/TeamWorkspace'
import FinanceWorkspace from './finance/FinanceWorkspace'
import BusinessProcessesWorkspace from './business-processes/BusinessProcessesWorkspace'
import DocumentsWorkspace from './documents/DocumentsWorkspace'
import more from './more/content'
import './ModuleWorkspace.css'

type PanelContent = { title: string; description: string; action: string; stats: string[][]; items: string[][] }
const panelContent: Record<string, PanelContent> = {
  Proyectos: projects,
  Grupos: groups,
  'Base de conocimientos': knowledge,
  Equipo: team,
  Finanzas: finance,
  'Procesos de negocio': businessProcesses,
  Documentos: documents,
  Más: more,
}

export default function ModuleWorkspace({ panel, onNotify, onOpenReports }: { panel: string; onNotify: (message: string) => void; onOpenReports?: () => void }) {
  if (panel === 'Proyectos') return <ProjectWorkspace onNotify={onNotify} />
  const data = panelContent[panel] ?? panelContent.Más
  const [query, setQuery] = useState('')
  const visibleItems = useMemo(() => data.items.filter((item) => item.join(' ').toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es'))), [data, query])

  if (panel === 'Grupos') return <GroupsWorkspace onNotify={onNotify}/>
  if (panel === 'Equipo') return <TeamWorkspace onNotify={onNotify}/>
  if (panel === 'Finanzas') return <FinanceWorkspace onNotify={onNotify} onOpenReports={onOpenReports}/>
  if (panel === 'Procesos de negocio') return <BusinessProcessesWorkspace onNotify={onNotify}/>
  if (panel === 'Documentos') return <DocumentsWorkspace onNotify={onNotify}/>

  return <section className="module-workspace">
    <header className="module-heading"><div><span className="module-eyebrow">Espacio de trabajo</span><h1>{data.title}</h1><p>{data.description}</p></div><button onClick={() => onNotify(data.action)}>{data.action}</button></header>
    <div className="module-stat-grid">{data.stats.map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong></article>)}</div>
    <section className="module-list-card"><header><h2>Recientes</h2><label><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Buscar en ${data.title.toLocaleLowerCase('es')}`} /></label></header>{visibleItems.length ? <div className="module-list">{visibleItems.map(([title, detail]) => <button key={title} onClick={() => onNotify(title)}><span className="module-list-icon"><ArrowUpRight size={16} /></span><span className="module-list-text"><strong>{title}</strong><small>{detail}</small></span><ArrowUpRight className="module-list-open" size={16} /></button>)}</div> : <p className="module-empty">No hay resultados para esta búsqueda.</p>}</section>
  </section>
}

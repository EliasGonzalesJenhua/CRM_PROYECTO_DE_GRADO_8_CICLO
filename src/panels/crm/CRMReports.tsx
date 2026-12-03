import { useState } from 'react'
import { Activity, ArrowLeft, BarChart3, CheckSquare, CircleDollarSign, Clock3, FileText, Infinity, RefreshCw, Timer, TrendingDown, TrendingUp, Users } from 'lucide-react'
import CRMTaskReports from './CRMTaskReports'
import CRMOpportunityReports from './CRMOpportunityReports'
import CRMProjectReports from './CRMProjectReports'
import CRMFinanceReports from './CRMFinanceReports'
import './CRMReports.css'

type ReportGroup='Tareas'|'CRM'|'Proyectos'|'Finanzas'
type Report={title:string;group:ReportGroup;icon:typeof Activity;color:string;description:string}
const reports:Report[]=[
 {title:'Resumen de tareas',group:'Tareas',icon:TrendingUp,color:'slate',description:'Vista general del estado y volumen de tareas.'},
 {title:'Tareas en curso',group:'Tareas',icon:Timer,color:'coral',description:'Tareas que se encuentran en progreso.'},
 {title:'Tareas por responsable',group:'Tareas',icon:Users,color:'teal',description:'DistribuciÃ³n de tareas asignadas por responsable.'},
 {title:'Todas las tareas',group:'Tareas',icon:Infinity,color:'mint',description:'Listado general de tareas del espacio de trabajo.'},
 {title:'Tiempo empleado por días',group:'Tareas',icon:Clock3,color:'pink',description:'Tiempo registrado por cada miembro del equipo.'},
 {title:'Tiempo estimado/empleado (todas las tareas)',group:'Tareas',icon:RefreshCw,color:'teal',description:'ComparaciÃ³n del tiempo estimado con el tiempo registrado.'},
 {title:'Tiempo estimado/empleado (completado)',group:'Tareas',icon:RefreshCw,color:'yellow',description:'ComparaciÃ³n de estimaciones y tiempo por responsable.'},
 {title:'Informe de CRM',group:'CRM',icon:BarChart3,color:'teal',description:'Resultados de ventas y actividad del CRM.'},
 {title:'Todas las oportunidades',group:'CRM',icon:Infinity,color:'mint',description:'Oportunidades agrupadas por etapa y responsable.'},
 {title:'Pagos',group:'Proyectos',icon:CircleDollarSign,color:'slate',description:'Pagos registrados en proyectos.'},
 {title:'Gastos futuros',group:'Proyectos',icon:Timer,color:'teal',description:'Gastos previstos para los proyectos.'},
 {title:'Ingresos futuros',group:'Proyectos',icon:Timer,color:'teal',description:'Ingresos previstos para los proyectos.'},
 {title:'Flujo de caja del proyecto',group:'Proyectos',icon:CircleDollarSign,color:'coral',description:'Entradas y salidas previstas por proyecto.'},
 {title:'Tareas pagadas',group:'Proyectos',icon:CheckSquare,color:'teal',description:'Tareas de proyecto con pago asociado.'},
 {title:'Flujo de caja',group:'Finanzas',icon:RefreshCw,color:'teal',description:'Movimientos financieros por periodo.'},
 {title:'PÃ©rdidas y Ganancias',group:'Finanzas',icon:TrendingDown,color:'coral',description:'Resumen de ingresos, gastos y resultado neto.'},
 {title:'Facturas',group:'Finanzas',icon:FileText,color:'slate',description:'Facturas emitidas y su estado de pago.'},
 {title:'Cuentas por pagar a proveedores',group:'Finanzas',icon:TrendingUp,color:'teal',description:'Saldos pendientes y fechas de vencimiento.'},
]
const groups:ReportGroup[]=['Tareas','CRM','Proyectos','Finanzas']

export default function CRMReports({onNotify}:{onNotify:(message:string)=>void}){
 const [tab,setTab]=useState('Todo');const [selected,setSelected]=useState<Report|null>(null);const [period,setPeriod]=useState('Este mes')
 const visibleGroups=tab==='Todo'?groups:[tab as ReportGroup]
 if(selected?.group==='Tareas')return <CRMTaskReports initialReport={selected.title} onBack={()=>setSelected(null)} onNotify={onNotify}/>
 if(selected?.group==='CRM')return <CRMOpportunityReports initialReport={selected.title} onBack={()=>setSelected(null)} onNotify={onNotify}/>
 if(selected?.group==='Proyectos')return <CRMProjectReports initialReport={selected.title} onBack={()=>setSelected(null)} onNotify={onNotify}/>
 if(selected?.group==='Finanzas')return <CRMFinanceReports initialReport={selected.title} onBack={()=>setSelected(null)} onNotify={onNotify}/>
 return <main className="crm-reports-page"><header className="crm-reports-header">{selected&&<button className="crm-report-back" onClick={()=>setSelected(null)} aria-label="Volver a informes"><ArrowLeft size={18}/></button>}<h1>{selected?.title??'Informes'}</h1>{selected&&<div className="crm-report-period"><select value={period} onChange={event=>setPeriod(event.target.value)}><option>Este mes</option><option>Esta semana</option><option>Este aÃ±o</option><option>Todo el tiempo</option></select></div>}
 {!selected&&<nav>{['Todo','Tareas','CRM','Proyectos','Finanzas'].map(item=><button key={item} className={tab===item?'active':''} onClick={()=>setTab(item)}>{item}</button>)}</nav>}
 </header>{selected?<section className="crm-report-detail"><p>{selected.description}</p><div className="crm-report-kpis"><article><span>Registros</span><strong>{selected.group==='Finanzas'?'8':'24'}</strong></article><article><span>Periodo</span><strong>{period}</strong></article><article><span>Actualizado</span><strong>Hoy</strong></article></div><div className="crm-report-detail-table"><header><h2>{selected.group}</h2><button onClick={()=>setSelected(null)}>Todos los informes</button></header><table><thead><tr><th>Nombre</th><th>Estado</th><th>Responsable</th><th>Valor</th></tr></thead><tbody>{(selected.group==='Finanzas'?[['ConstrucciÃ³n de viviendas personalizadas','Nuevo','Eddie Conley','S/ 250,000'],['Plan de mejoras para inquilinos','CalificaciÃ³n','Luis SÃ¡nchez','S/ 40,000'],['ConstrucciÃ³n de bodegas','EstimaciÃ³n','Ellen Knight','S/ 38,000'],['RemodelaciÃ³n de oficinas','Propuesta','No definido','S/ 40,000']]:[['Elemento de ejemplo','En curso','Eleyas','â€”'],['Elemento de ejemplo','Completado','Equipo','â€”']]).map((row,index)=><tr key={`${row[0]}-${index}`}>{row.map((cell,i)=><td key={`${cell}-${i}`}>{cell}</td>)}</tr>)}</tbody></table></div></section>:<div className="crm-report-groups">{visibleGroups.map(group=><section className="crm-report-group" key={group}><h2>{group}</h2><div className="crm-report-cards">{reports.filter(item=>item.group===group).map(({title,icon:Icon,color, ...report})=><button className="crm-report-card" key={title} onClick={()=>setSelected({title,icon:Icon,color,...report})}><span className={`crm-report-icon ${color}`}><Icon size={20}/></span><span className="crm-report-card-title">{title}</span></button>)}</div></section>)}</div>}</main>
}



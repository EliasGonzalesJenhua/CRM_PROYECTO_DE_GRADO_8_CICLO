import { useState } from 'react'
import { ChevronDown, Grip, Info, Plus, X } from 'lucide-react'
import './BusinessAnalytics.css'

const tasks = [
  'Cimentación de hormigón',
  'Instalar conductos de HVAC',
  'Crear planos de planta en 2D',
  'Dibujar las elevaciones',
  'Presentar muestras de materiales al cliente para su aprobación',
  'Preparar especificaciones y precios de materiales y acabados',
]

const stages = [
  { name: 'Nuevo', value: 0, color: '#3761ed' },
  { name: 'Calificación', value: 0, color: '#a642bd' },
  { name: 'Estimación', value: 0, color: '#ffb300' },
  { name: 'Propuesta', value: 0, color: '#219653' },
]

function WidgetGrip() {
  return <button className="analytics-grip" aria-label="Opciones del widget"><Grip size={14} /></button>
}

export default function BusinessAnalytics({ onNotify }: { onNotify: (message: string) => void }) {
  const [period, setPeriod] = useState('Mes actual')
  const [taskFilter, setTaskFilter] = useState('Todo')
  const [checkedTasks, setCheckedTasks] = useState<string[]>([])
  const visibleTasks = taskFilter === 'Todo' ? tasks : taskFilter === 'Sin fecha' ? tasks.slice(3) : tasks.slice(0, 3)

  return <div className="analytics-page">
    <div className="analytics-toolbar">
      <div className="analytics-filters"><label className="period-filter">Período: <select value={period} onChange={(event) => setPeriod(event.target.value)}><option>Mes actual</option><option>Esta semana</option><option>Trimestre actual</option><option>Este año</option></select><button aria-label="Limpiar período" onClick={() => setPeriod('Mes actual')}><X size={13} /></button></label><button className="organization-filter" onClick={() => onNotify('Selecciona una organización')}>Organización <ChevronDown size={13} /></button></div>
      <button className="invoice-create" onClick={() => onNotify('Crear factura')}><Plus size={16} /> Factura <ChevronDown size={13} /></button>
    </div>

    <div className="analytics-columns">
      <div className="analytics-left-column">
        <div className="analytics-summary-row">
          <div className="analytics-summary-stack">
            <article className="analytics-card gradient-card opportunity-value"><WidgetGrip /><span>Valor de oportunidades activas</span><strong>368,000</strong><small>Activo</small></article>
            <article className="analytics-card conversion-card"><WidgetGrip /><span>Conversión de etapas del <Info size={13} /></span><strong>0%</strong><small>Embudo de ventas, Nuevo - Propuesta</small></article>
          </div>
          <article className="analytics-card opportunities-card"><WidgetGrip /><div className="analytics-card-heading"><div><h2>Mis Oportunidades</h2><small>Embudo de ventas</small></div><select aria-label="Etapa de oportunidades"><option>Todas las etapas</option><option>Nuevo</option><option>Calificación</option><option>Estimación</option><option>Propuesta</option></select></div><p className="no-data">Sin datos</p></article>
        </div>

        <article className="analytics-card task-status-card"><WidgetGrip /><div className="analytics-card-heading"><div><h2>Tareas por estado</h2><small>Parámetros del filtro</small></div></div><div className="status-chart-area"><div className="donut-chart"><div className="donut-center"><strong>13 tareas</strong><span>4 de 4</span></div></div><div className="status-legend"><span><i className="legend-red" />Pendiente: 4</span><span><i className="legend-orange" />En curso: 5</span><span><i className="legend-yellow" />Aprobación: 2</span><span><i className="legend-green" />Terminado: 2</span></div></div></article>

        <article className="analytics-card project-stage-card"><WidgetGrip /><div className="analytics-card-heading"><div><h2>Proyectos por etapas</h2><small>Parámetros del filtro</small></div><select aria-label="Filtrar proyectos"><option>Construcción de c...</option><option>Todos los proyectos</option></select></div><div className="bar-chart"><div className="bar-y-labels"><span>2</span><span>1</span><span>0</span></div><div className="bar-plot"><div className="bar-grid-line line-two" /><div className="bar-grid-line line-one" /><div className="bar-grid-line line-zero" /><div className="bar-value">1 Piezas.</div><div className="bar-single" /><div className="bar-x-labels">{['Pre-construcción', 'Preparación del sitio', 'Cimentación y estructura', 'Trabajo exterior', 'Trabajo interior', 'Cierre'].map((label) => <span key={label}>{label}</span>)}</div></div></div></article>
      </div>

      <div className="analytics-right-column">
        <article className="analytics-card pipeline-card"><WidgetGrip /><div className="analytics-card-heading"><div><h2>Pipeline <Info size={15} /></h2><small>Embudo de ventas</small></div></div><div className="pipeline-content"><div className="funnel">{stages.map((stage, index) => <div key={stage.name} className={`funnel-stage funnel-stage-${index + 1}`} style={{ backgroundColor: stage.color }}>{stage.name}: {stage.value}</div>)}</div><div className="pipeline-legend">{stages.map((stage) => <div key={stage.name}><i style={{ background: stage.color }} /><span>{stage.name}: {stage.value}<small>0%　♙</small></span></div>)}</div></div><div className="pipeline-footer"><span>Perdido: 0 (0%)　♙</span><span>Pausado: 0 (0%)　♙</span></div></article>

        <div className="analytics-stat-row"><article className="analytics-card profitability-card"><WidgetGrip /><span>Resumen de rentabilidad</span><strong>42.86 %</strong></article><article className="analytics-card gradient-card project-expenses"><WidgetGrip /><span>Gastos de proyectos activos</span><strong>40,000</strong></article></div>

        <article className="analytics-card my-tasks-card"><div className="tasks-heading"><h2>Mis tareas</h2><div className="task-filters">{['Todo', 'Hoy', 'Mañana', 'Sin fecha'].map((filter) => <button className={taskFilter === filter ? 'task-filter-active' : ''} key={filter} onClick={() => setTaskFilter(filter)}>{filter}</button>)}<button className="task-add" aria-label="Añadir tarea" onClick={() => onNotify('Crear tarea')}><Plus size={16} /></button><WidgetGrip /></div></div><div className="analytics-task-list">{visibleTasks.map((task, index) => <label className="analytics-task" key={task}><input type="checkbox" checked={checkedTasks.includes(task)} onChange={(event) => setCheckedTasks((current) => event.target.checked ? [...current, task] : current.filter((item) => item !== task))} /><span className="task-copy"><strong className={checkedTasks.includes(task) ? 'task-done' : ''}>{task}</strong><small>Comenzar hace 3 años　 Fecha límite en 4 semanas</small></span><i className={`task-color task-color-${index % 3}`} /></label>)}</div></article>

        <article className="analytics-card invoices-card gradient-card"><WidgetGrip /><span>Facturas emitidas</span><div className="invoice-total"><strong>167,300</strong><small>4 uds.</small></div><div className="invoice-progress"><i /></div><small className="invoice-paid">40,000 <span>1 uds. pagado</span></small></article>
      </div>
    </div>
  </div>
}

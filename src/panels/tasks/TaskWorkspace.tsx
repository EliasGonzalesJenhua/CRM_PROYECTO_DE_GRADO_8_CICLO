import { useMemo, useState } from 'react'
import { Archive, CalendarDays, Check, ChevronDown, ChevronLeft, Copy, ExternalLink, Flag, MoreVertical, Paperclip, Pencil, Plus, Settings, SlidersHorizontal, Trash2, UserPlus, X } from 'lucide-react'
import './TaskWorkspace.css'
import BusinessProcessTasksWorkspace from './BusinessProcessTasksWorkspace'

type TaskStatus = 'Por hacer' | 'En progreso' | 'Requiere aprobación' | 'Completada'
type Task = { id: number; title: string; status: TaskStatus; due: string; project: string; assignee: string; description?: string; priority?: string; startDate?: string; checklist?: { text: string; done: boolean }[]; subtasks?: string[]; attachments?: string[]; approvalRequired?: boolean; allowDueChange?: boolean }
const seedTasks: Task[] = [
  { id: 1, title: 'Completar el diseño arquitectónico e ingeniero', status: 'Por hacer', due: 'En 4 semanas', project: 'Construcción de casas personalizadas', assignee: 'Eleyas' },
  { id: 2, title: 'Crear planos de planta en 2D', status: 'Por hacer', due: 'En 4 semanas', project: 'Arquitectos', assignee: 'Eleyas' },
  { id: 3, title: 'Dibujar las elevaciones', status: 'En progreso', due: 'En 4 semanas', project: 'Arquitectos', assignee: 'Eleyas' },
  { id: 4, title: 'Presentar muestras de materiales al cliente para su aprobación', status: 'Por hacer', due: 'En 4 semanas', project: 'Adquisiciones', assignee: 'Eleyas' },
  { id: 5, title: 'Preparar especificaciones y precios de materiales y acabados', status: 'En progreso', due: 'En 4 semanas', project: 'Adquisiciones', assignee: 'Eleyas' },
  { id: 6, title: 'Crear un plan de iluminación', status: 'Por hacer', due: 'En 4 semanas', project: 'Arquitectos', assignee: 'Eleyas' },
  { id: 7, title: 'Cimentación de hormigón', status: 'Por hacer', due: 'En 4 semanas', project: 'Construcción de casas personalizadas', assignee: 'Eleyas' },
  { id: 8, title: 'Instalar conductos de HVAC', status: 'Por hacer', due: 'En 4 semanas', project: 'Construcción de casas personalizadas', assignee: 'Eleyas' },
  { id: 9, title: 'Realizar inspecciones finales', status: 'Por hacer', due: 'En 4 semanas', project: 'Construcción de casas personalizadas', assignee: 'Eleyas' },
  { id: 10, title: 'Coordinar con las compañías de servicios públicos', status: 'Requiere aprobación', due: 'En 4 semanas', project: 'Construcción de casas personalizadas', assignee: 'Eleyas' },
  { id: 11, title: 'Instalar tuberías de gas', status: 'Requiere aprobación', due: 'En 4 semanas', project: 'Construcción de casas personalizadas', assignee: 'Eleyas' },
  { id: 12, title: 'Instalar medidas de control de erosión', status: 'Completada', due: 'En 4 semanas', project: 'Construcción de casas personalizadas', assignee: 'Eleyas' },
  { id: 13, title: 'Nivelar el terreno hasta la cota deseada', status: 'Completada', due: 'En 4 semanas', project: 'Construcción de casas personalizadas', assignee: 'Eleyas' },
]

function readTasks(): Task[] {
  try { return JSON.parse(localStorage.getItem('flowlu-tasks') ?? 'null') as Task[] | null ?? seedTasks } catch { return seedTasks }
}

export default function TaskWorkspace({ onNotify }: { onNotify: (message: string) => void }) {
  const [tasks, setTasks] = useState<Task[]>(readTasks)
  const [view, setView] = useState('Por hacer')
  const [businessProcessTasks, setBusinessProcessTasks] = useState(false)
  const [filter, setFilter] = useState('Todo')
  const [draft, setDraft] = useState('')
  const [project, setProject] = useState('Construcción de casas personalizadas')
  const [showCompleted, setShowCompleted] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newDescription, setNewDescription] = useState('')
  const [priority, setPriority] = useState('Media')
  const [startDate, setStartDate] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [otherFields, setOtherFields] = useState(false)
  const [collapsedColumns, setCollapsedColumns] = useState<TaskStatus[]>([])
  const [openCardMenu, setOpenCardMenu] = useState<number | null>(null)
  const [draggingTask, setDraggingTask] = useState<number | null>(null)
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null)
  const [newTaskStatus, setNewTaskStatus] = useState<TaskStatus>('Por hacer')
  const [assignee, setAssignee] = useState('Eleyas')
  const [checklist, setChecklist] = useState<{ text: string; done: boolean }[]>([])
  const [checklistDraft, setChecklistDraft] = useState('')
  const [subtasks, setSubtasks] = useState<string[]>([])
  const [subtaskDraft, setSubtaskDraft] = useState('')
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const [approvalRequired, setApprovalRequired] = useState(false)
  const [allowDueChange, setAllowDueChange] = useState(false)
  const persist = (next: Task[]) => { setTasks(next); localStorage.setItem('flowlu-tasks', JSON.stringify(next)) }
  const visibleTasks = useMemo(() => tasks.filter((task) => filter === 'Todo' || (filter === 'Hoy' ? task.status !== 'Completada' : filter === 'Sin fecha' ? !task.due : task.assignee === 'Eleyas')), [tasks, filter])
  const addTask = () => {
    if (!draft.trim()) return
    persist([{ id: Date.now(), title: draft.trim(), status: 'Por hacer', due: 'Sin fecha', project, assignee: 'Eleyas' }, ...tasks])
    setDraft('')
    onNotify('Tarea creada')
  }
  const saveDetailedTask = (keepOpen = false) => {
    if (!newTitle.trim()) { onNotify('Escribe el nombre de la tarea'); return }
    const due = dueDate ? new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'long' }).format(new Date(`${dueDate}T12:00:00`)) : 'Sin fecha'
    const savedTask: Task = { id: editingTaskId ?? Date.now(), title: newTitle.trim(), status: editingTaskId === null ? newTaskStatus : tasks.find((task) => task.id === editingTaskId)?.status ?? newTaskStatus, due, project, assignee, description: newDescription.trim(), priority, startDate, checklist, subtasks, attachments: selectedFiles, approvalRequired, allowDueChange }
    persist(editingTaskId === null ? [savedTask, ...tasks] : tasks.map((task) => task.id === editingTaskId ? savedTask : task))
    setEditingTaskId(null)
    setNewTaskStatus('Por hacer')
    setNewTitle('')
    setNewDescription('')
    setChecklist([]); setSubtasks([]); setSelectedFiles([]); setChecklistDraft(''); setSubtaskDraft(''); setAssignee('Eleyas'); setApprovalRequired(false); setAllowDueChange(false)
    if (!keepOpen) setCreateOpen(false)
    onNotify('Tarea creada')
  }
  const openNewTask = (status: TaskStatus = 'Por hacer') => {
    setEditingTaskId(null); setNewTaskStatus(status); setNewTitle(''); setNewDescription(''); setPriority('Media'); setStartDate(''); setDueDate(''); setChecklist([]); setSubtasks([]); setSelectedFiles([]); setChecklistDraft(''); setSubtaskDraft(''); setAssignee('Eleyas'); setApprovalRequired(false); setAllowDueChange(false); setOtherFields(false); setCreateOpen(true)
  }
  const toggleTask = (id: number) => persist(tasks.map((task) => task.id === id ? { ...task, status: task.status === 'Completada' ? 'Por hacer' : 'Completada' } : task))
  const updateTaskStatus = (id: number, status: TaskStatus) => persist(tasks.map((task) => task.id === id ? { ...task, status } : task))
  const openTaskEditor = (task: Task) => { setEditingTaskId(task.id); setNewTaskStatus(task.status); setNewTitle(task.title); setNewDescription(task.description ?? ''); setPriority(task.priority ?? 'Media'); setChecklist(task.checklist ?? []); setSubtasks(task.subtasks ?? []); setSelectedFiles(task.attachments ?? []); setAssignee(task.assignee); setApprovalRequired(task.approvalRequired ?? false); setAllowDueChange(task.allowDueChange ?? false); setDueDate(''); setCreateOpen(true); setOpenCardMenu(null) }
  const taskAction = (action: string, task: Task) => {
    setOpenCardMenu(null)
    if (action === 'Editar') return openTaskEditor(task)
    if (action === 'Asignar prioridad alta') return persist(tasks.map((item) => item.id === task.id ? { ...item, priority: 'Alta' } : item))
    if (action === 'Copiar') return persist([{ ...task, id: Date.now(), title: `${task.title} (copia)`, status: 'Por hacer' }, ...tasks])
    if (action === 'Archivar' || action === 'Eliminar') return persist(tasks.filter((item) => item.id !== task.id))
    if (action === 'Añadir seguidores') return onNotify(`Seguidores añadidos a: ${task.title}`)
    if (action === 'Abrir en nueva pestaña') return window.open(`${window.location.href.split('#')[0]}#tarea-${task.id}`, '_blank', 'noopener')
    if (action === 'Copiar enlace') { void navigator.clipboard?.writeText(`${window.location.href.split('#')[0]}#tarea-${task.id}`); return onNotify('Enlace de la tarea copiado') }
    onNotify(action)
  }
  const navFilters = ['Recibidos', 'Todo', 'Hoy', 'Mañana', 'Sin fecha', 'Asignado a', 'Soy seguidor', 'Soy colaborador', 'Requiere mi aprobación', 'Pendiente de aprobación']
  const views = ['Por hacer', 'Tablero Kanban', 'Lista de tareas', 'Gantt', 'Calendario']

  if (businessProcessTasks) return <BusinessProcessTasksWorkspace onBack={() => setBusinessProcessTasks(false)} />

  return <div className="tasks-page">
    <header className="tasks-header"><div><h2>Tareas</h2><nav className="tasks-views">{views.map((name) => <button key={name} className={view === name ? 'selected' : ''} onClick={() => setView(name)}>{name}</button>)}</nav></div><div className="tasks-header-actions"><button className="tasks-create" onClick={() => openNewTask()}>Crear <ChevronDown size={15} /></button><button aria-label="Ajustes de tareas" onClick={() => onNotify('Ajustes de tareas')}><Settings size={20} /></button><button aria-label="Opciones" onClick={() => onNotify('Más opciones de tareas')}>⋮</button></div></header>
    <div className="tasks-layout"><aside className="tasks-sidebar"><div className="tasks-sidebar-title"><strong>Tareas</strong><button aria-label="Crear una tarea" onClick={() => openNewTask()}><Plus size={19} /></button></div>
      {navFilters.map((name, index) => <button key={name} className={`${filter === name ? 'active' : ''} ${index === 5 || index === 8 ? 'filter-separated' : ''}`} onClick={() => setFilter(name)}><span>{['□', '■', '☆', '▦', '◷', '♙', '☆', '♧', '✓', '◷'][index]}</span>{name}<small>{name === 'Todo' ? tasks.filter((task) => task.status !== 'Completada').length : name === 'Requiere mi aprobación' ? 2 : 0}</small></button>)}
      <button className="task-side-project" onClick={() => setProject(project === 'Construcción de casas personalizadas' ? 'Arquitectos' : 'Construcción de casas personalizadas')}>Proyectos <ChevronDown size={13} /></button><button className="project-filter" onClick={() => setFilter('Todo')}>Construcción de casas person... <small>4</small></button>
      <button className="task-completed-toggle" onClick={() => setShowCompleted((shown) => !shown)}><Check size={14} /> Tareas completadas <small>{tasks.filter((task) => task.status === 'Completada').length}</small></button>
      <button className="task-business-process-link" onClick={() => setBusinessProcessTasks(true)}><span>◈</span> Procesos de negocio <ChevronDown size={13}/></button><button className="task-business-process-subitem" onClick={() => setBusinessProcessTasks(true)}>Mis tareas</button>
    </aside><section className="tasks-content">
      <div className="task-create-row"><input id="task-draft" value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') addTask() }} placeholder="Escribe una nueva tarea" /><select aria-label="Proyecto" value={project} onChange={(event) => setProject(event.target.value)}><option>Construcción de casas personalizadas</option><option>Arquitectos</option><option>Adquisiciones</option></select><button aria-label="Agregar tarea" onClick={addTask}><Check size={18} /></button></div>
      {view === 'Tablero Kanban' ? <div className="task-kanban">{(['Por hacer', 'En progreso', 'Requiere aprobación', 'Completada'] as const).map((status) => { const collapsed = collapsedColumns.includes(status); const columnTasks = visibleTasks.filter((task) => task.status === status); return <section key={status} className={`task-kanban-column ${collapsed ? 'collapsed' : ''}`} onDragOver={(event) => event.preventDefault()} onDrop={() => { if (draggingTask !== null) updateTaskStatus(draggingTask, status); setDraggingTask(null) }}><header><button className="task-column-collapse" aria-label={collapsed ? 'Expandir columna' : 'Contraer columna'} onClick={() => setCollapsedColumns((cols) => collapsed ? cols.filter((name) => name !== status) : [...cols, status])}>{collapsed ? <ChevronDown size={15} /> : <ChevronLeft size={15} />}</button>{!collapsed && <><div><b>{status}</b><small>{columnTasks.length} Tareas</small></div><button className="task-column-add" aria-label={`Agregar tarea a ${status}`} onClick={() => openNewTask(status)}><Plus size={16} /></button></>}</header>{!collapsed && <div className="task-kanban-cards">{columnTasks.map((task) => <article key={task.id} draggable onDragStart={() => setDraggingTask(task.id)} onDragEnd={() => setDraggingTask(null)} className={draggingTask === task.id ? 'dragging' : ''}><div className="task-card-top"><button className="task-card-open" onClick={() => openTaskEditor(task)}><Pencil size={13} /></button><strong>{task.title}</strong><button className="task-card-menu-trigger" aria-label={`Opciones de ${task.title}`} onClick={() => setOpenCardMenu(openCardMenu === task.id ? null : task.id)}><MoreVertical size={16} /></button>{openCardMenu === task.id && <div className="task-card-menu">{[[Pencil,'Editar'],[ExternalLink,'Abrir en nueva pestaña'],[Copy,'Copiar enlace'],[Flag,'Asignar prioridad alta'],[UserPlus,'Añadir seguidores'],[Copy,'Copiar'],[Archive,'Archivar'],[Trash2,'Eliminar']].map(([Icon, label]) => { const MenuIcon = Icon as typeof Pencil; const text = label as string; return <button key={text} onClick={() => taskAction(text, task)}><MenuIcon size={14} />{text}</button> })}</div>}</div><p>{task.project === 'Construcción de casas personalizadas' ? 'Proyecto' : 'Grupo'}: {task.project}</p>{task.priority && <small className="task-card-priority">Prioridad {task.priority}</small>}<div className="task-card-meta"><span className="task-avatar">E</span><span>▣</span>{task.due}</div><select aria-label="Cambiar etapa" value={task.status} onChange={(event) => updateTaskStatus(task.id, event.target.value as TaskStatus)}><option>Por hacer</option><option>En progreso</option><option>Requiere aprobación</option><option>Completada</option></select></article>)}</div>}</section> })}</div> : view === 'Gantt' || view === 'Calendario' ? <div className="tasks-empty-view"><CalendarDays size={28} /><h3>{view}</h3><p>Organiza tus tareas por fechas y proyectos.</p><div className="task-date-list">{visibleTasks.filter((task) => task.status !== 'Completada').map((task) => <article key={task.id}><span>{task.due}</span><b>{task.title}</b></article>)}</div></div> : <div className="task-list"><div className="task-list-toolbar"><span>{filter === 'Todo' ? 'Todo' : filter}</span><button onClick={() => onNotify('Filtros de tareas')}><SlidersHorizontal size={15} /> Filtrar</button></div>{visibleTasks.filter((task) => showCompleted || task.status !== 'Completada').map((task) => <article className="task-row" key={task.id}><button className={`task-check ${task.status === 'Completada' ? 'done' : ''}`} aria-label={task.status === 'Completada' ? 'Marcar pendiente' : 'Completar tarea'} onClick={() => toggleTask(task.id)}>{task.status === 'Completada' && <Check size={14} />}</button><div className="task-detail"><strong>{task.title}</strong><p><span>Comenzar hace 3 años</span><span>Fecha límite {task.due}</span></p><small>{task.project === 'Construcción de casas personalizadas' ? 'Proyecto' : 'Grupo'}: {task.project}</small></div><button className="task-row-more" aria-label="Opciones de tarea" onClick={() => onNotify(task.title)}>⋮</button></article>)}</div>}
    </section></div>
    {createOpen && <div className="task-create-overlay" role="dialog" aria-modal="true" aria-labelledby="task-create-title"><section className="task-create-dialog"><header><button className="task-create-close" aria-label="Cerrar" onClick={() => setCreateOpen(false)}><X size={18} /></button><h2 id="task-create-title">Crear una tarea</h2><button className="task-template" onClick={() => onNotify('Plantillas de tareas')}>Plantillas de tareas <ChevronDown size={14} /></button></header>
      <nav className="task-create-tabs"><button className={!otherFields ? 'selected' : ''} onClick={() => setOtherFields(false)}>Principal</button><button className={otherFields ? 'selected' : ''} onClick={() => setOtherFields(true)}>Otros</button></nav>
      <div className="task-create-form">{!otherFields ? <>
        <div className="task-form-top"><label>Nombre <b>*</b><input autoFocus value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="Tarea #" /></label><label>Prioridad<select value={priority} onChange={(event) => setPriority(event.target.value)}><option>Alta</option><option>Media</option><option>Baja</option></select></label></div>
        <div className="task-description"><div className="task-editor-tools"><button onClick={() => setNewDescription((text) => `${text} ** **`)}>B</button><button onClick={() => setNewDescription((text) => `${text} * *`)}>I</button><button onClick={() => onNotify('Formato de lista')}>☷</button><button onClick={() => onNotify('Adjuntar imagen')}>▣</button><button onClick={() => onNotify('Insertar enlace')}>↗</button></div><textarea value={newDescription} onChange={(event) => setNewDescription(event.target.value)} placeholder="Descripción detallada de la tarea" /></div>
        <div className="task-checklist"><button className="task-checklist-add" onClick={() => { if (checklistDraft.trim()) { setChecklist((items) => [...items, { text: checklistDraft.trim(), done: false }]); setChecklistDraft('') } else setChecklistDraft(' ') }}><Plus size={14} /> Añadir checklist</button>{checklistDraft !== '' && <form onSubmit={(event) => { event.preventDefault(); if (checklistDraft.trim()) setChecklist((items) => [...items, { text: checklistDraft.trim(), done: false }]); setChecklistDraft('') }}><input autoFocus placeholder="Nuevo elemento del checklist" value={checklistDraft.trimStart()} onChange={(event) => setChecklistDraft(event.target.value)} /><button type="submit">Añadir</button></form>}{checklist.map((item, index) => <label className="task-checklist-item" key={`${item.text}-${index}`}><input type="checkbox" checked={item.done} onChange={(event) => setChecklist((items) => items.map((entry, itemIndex) => itemIndex === index ? { ...entry, done: event.target.checked } : entry))} />{item.text}<button onClick={() => setChecklist((items) => items.filter((_, itemIndex) => itemIndex !== index))}>×</button></label>)}</div>
        <label className="task-attach"><Paperclip size={15} /> Adjuntar archivos<input type="file" multiple onChange={(event) => { const files = Array.from(event.target.files ?? []).map((file) => file.name); setSelectedFiles((current) => [...current, ...files]) }} /></label>{selectedFiles.length > 0 && <div className="task-selected-files">{selectedFiles.map((file, index) => <span key={`${file}-${index}`}>{file}<button aria-label={`Quitar ${file}`} onClick={() => setSelectedFiles((items) => items.filter((_, fileIndex) => fileIndex !== index))}>×</button></span>)}</div>}
        <div className="task-form-section"><label>Responsable<select value={assignee} onChange={(event) => setAssignee(event.target.value)}><option>Eleyas</option><option>No definido</option></select></label><a onClick={() => onNotify('Seleccionar varios responsables')}>Seleccione varios</a><a onClick={() => onNotify('Añadir titular')}>Titular</a><a onClick={() => onNotify('Añadir colaboradores')}>Colaboradores</a><a onClick={() => onNotify('Añadir seguidores')}>Seguidores</a></div>
        <div className="task-date-fields"><label>Fecha de inicio<input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} /></label><label>Fecha límite<input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} /></label><label className="task-approval"><input type="checkbox" checked={allowDueChange} onChange={(event) => setAllowDueChange(event.target.checked)} /> El responsable puede cambiar la fecha límite de esta tarea</label></div>
        <div className="task-form-section task-workflow"><label>Flujo de trabajo<select value={newTaskStatus} onChange={(event) => setNewTaskStatus(event.target.value as TaskStatus)}><option>Por hacer</option><option>En progreso</option><option>Requiere aprobación</option><option>Completada</option></select></label><label className="task-approval"><input type="checkbox" checked={approvalRequired} onChange={(event) => setApprovalRequired(event.target.checked)} /> Esta tarea necesita la aprobación del titular</label></div>
        <div className="task-form-section"><label>Proyecto o grupo<select value={project} onChange={(event) => setProject(event.target.value)}><option>Construcción de casas personalizadas</option><option>Arquitectos</option><option>Adquisiciones</option></select></label></div>
        <div className="task-subtasks"><h3>Subtareas</h3><form onSubmit={(event) => { event.preventDefault(); if (subtaskDraft.trim()) setSubtasks((items) => [...items, subtaskDraft.trim()]); setSubtaskDraft('') }}><input value={subtaskDraft} onChange={(event) => setSubtaskDraft(event.target.value)} placeholder="Nueva subtarea" /><button type="submit">Nueva subtarea</button></form>{subtasks.map((item, index) => <div key={`${item}-${index}`}>{item}<button onClick={() => setSubtasks((items) => items.filter((_, itemIndex) => itemIndex !== index))}>Quitar</button></div>)}<button className="task-add-existing" onClick={() => onNotify('Selecciona una tarea existente desde la lista para vincularla como subtarea')}>Añadir una tarea existente como subtarea</button></div>
      </> : <div className="task-other-fields"><label>Etiquetas<input placeholder="Añadir etiquetas" /></label><label>Estimación de tiempo<input placeholder="0 h 00 min" /></label><label>Visibilidad<select><option>Todos los participantes</option><option>Solo participantes</option></select></label><label>Lista de tareas<select><option>Sin lista</option><option>Por hacer</option></select></label></div>}</div>
      <footer><button className="task-save" onClick={() => saveDetailedTask()}>Guardar</button><button className="task-save-new" onClick={() => saveDetailedTask(true)}>Guardar y crear nuevo</button><button className="task-cancel" onClick={() => setCreateOpen(false)}>Cancelar</button></footer>
    </section></div>}
    </div>
}

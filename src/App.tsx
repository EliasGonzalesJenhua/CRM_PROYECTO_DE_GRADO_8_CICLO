import { useEffect, useState } from 'react'
import {
  Bell,
  Bot,
  BriefcaseBusiness,
  ContactRound,
  CircleHelp,
  FileText,
  Filter,
  FolderKanban,
  Grid2X2,
  Home,
  Mail,
  MessageSquare,
  MoreVertical,
  Network,
  Plus,
  Search,
  Smartphone,
  Users,
  Wallet,
  X,
  Play,
  Video,
  ListTodo,
} from 'lucide-react'
import tourImage from './assets/flowlu-tour.png'
import ProfileSettings from './ProfileSettings'
import BusinessAnalytics from './panels/home/BusinessAnalytics'
import InviteUserPanel from './InviteUserPanel'
import ApplicationsSettings from './ApplicationsSettings'
import ChatbotWidget from './ChatbotWidget'
import TaskWorkspace from './panels/tasks/TaskWorkspace'
import CRMWorkspace from './panels/crm/CRMWorkspace'
import ModuleWorkspace from './panels/ModuleWorkspace'
import './TourVideo.css'
import './TourVideoLinks.css'
import './App.css'

const sideItems = [
  { label: 'Inicio', icon: Home },
  { label: 'Tareas', icon: ListTodo },
  { label: 'CRM', icon: Filter },
  { label: 'Proyectos', icon: FolderKanban },
  { label: 'Grupos', icon: Network },
  { label: 'Equipo', icon: Users },
  { label: 'Finanzas', icon: Wallet },
  { label: 'Procesos de\nnegocio', icon: BriefcaseBusiness },
  { label: 'Documentos', icon: FileText },
  { label: 'Chatbot', icon: Bot },
]

const setupSteps = [
  { title: 'Configura tu cuenta', description: 'Agrega tus datos personales a tu perfil, sube tu foto y personaliza la apariencia de tu cuenta.', button: 'Completa tu perfil' },
  { title: 'Invita a tus colegas', description: 'Envía invitaciones a tus compañeros y configura los permisos. Determina a qué deben acceder exactamente tus compañeros de equipo en el portal.', button: 'Añadir más usuarios' },
  { title: 'Instalar aplicaciones adicionales', description: 'Maximiza las capacidades de CRM incorporando módulos adicionales a tu cuenta. Siempre puedes desactivar los complementos que no necesites.', button: 'Ver todas las aplicaciones' },
  { title: 'Importa tus datos', description: 'Utilice la importación CSV para cargar su base de datos de clientes.', button: 'Cargar contactos' },
  { title: 'Crea tu primer proyecto', description: 'Sumérgete en la gestión eficaz de proyectos con CRM. Incluye a tu equipo en los proyectos en curso, delega tareas con facilidad, haz un seguimiento de la carga de trabajo y planifica el presupuesto.', button: 'Crear un nuevo proyecto' },
]

const resources = [
  { title: 'Tareas', links: ['Estados personalizados de tareas', 'Automatización de tareas', 'Control de tiempo', 'Tareas recurrentes'] },
  { title: 'Proyectos', links: ['Creando un nuevo proyecto', 'Flujos de trabajo de proyectos', 'Gestión financiera', 'Portafolios de proyectos'] },
  { title: 'Finanzas', links: ['Ajustes iniciales', 'Categorías financieras', 'Seguimiento de gastos y pagos', 'Presupuestos'] },
  { title: 'Clientes y ventas', links: ['Importar clientes', 'Configuración de un pipeline', 'Gestionar las oportunidades', 'Integración del correo electrónico'] },
  { title: 'Documentos y facturación', links: ['Añadir productos y servicios', 'Tramitación de facturas', 'Formularios para documentos', 'Gestión de documentos'] },
  { title: 'Más', links: ['Crear una base de conocimientos', 'Listas y campos personalizados', 'Calendario', 'Mapas mentales'] },
]

function QrPattern({ variant }: { variant: number }) {
  const blocks = Array.from({ length: 225 }, (_, i) => {
    const x = i % 15
    const y = Math.floor(i / 15)
    const inFinder = (x < 5 && y < 5) || (x > 9 && y < 5) || (x < 5 && y > 9)
    const fx = x > 9 ? x - 10 : x
    const fy = y > 9 ? y - 10 : y
    const finder = inFinder && (fx === 0 || fx === 4 || fy === 0 || fy === 4 || (fx === 2 && fy === 2))
    const filled = finder || (!inFinder && ((x * 7 + y * 11 + variant * 5 + x * y) % 4 !== 0))
    return filled ? <rect key={i} x={x + 1} y={y + 1} width="0.9" height="0.9" rx="0.12" /> : null
  })
  return <svg className="qr-pattern" viewBox="0 0 17 17" aria-hidden="true"><rect width="17" height="17" rx="1" fill="white" /><g fill="#252525">{blocks}</g></svg>
}

function App() {
  const [active, setActive] = useState('Inicio')
  const [openCrmReports, setOpenCrmReports] = useState(false)
  useEffect(() => { if (active !== 'CRM') setOpenCrmReports(false) }, [active])
  const [tab, setTab] = useState('Panel de bienvenida')
  const [searchOpen, setSearchOpen] = useState(false)
  const [showProfileSettings, setShowProfileSettings] = useState(false)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [applicationsOpen, setApplicationsOpen] = useState(false)
  const [chatbotOpen, setChatbotOpen] = useState(false)
  const [videoOpen, setVideoOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [appRenderDate, setAppRenderDate] = useState(() => new Date())
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [addCalendarEvent, setAddCalendarEvent] = useState(false)
  const [calendarEventName, setCalendarEventName] = useState('')
  const [calendarEvents, setCalendarEvents] = useState<{ date: string; title: string }[]>(() => {
    try { return JSON.parse(localStorage.getItem('flowlu-calendar-events') ?? '[]') as { date: string; title: string }[] } catch { return [] }
  })
  useEffect(() => {
    const updateDate = () => setAppRenderDate(new Date())
    const timer = window.setInterval(updateDate, 60_000)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => { localStorage.setItem('flowlu-calendar-events', JSON.stringify(calendarEvents)) }, [calendarEvents])
  const weekDay = new Intl.DateTimeFormat('es-PE', { weekday: 'short' }).format(appRenderDate).replace('.', '').replace(/^./, (letter) => letter.toLocaleUpperCase('es-PE'))
  const day = appRenderDate.getDate()
  const calendarDate = new Intl.DateTimeFormat('es-PE', { weekday: 'long', day: 'numeric', month: 'long' }).format(appRenderDate).replace(/^./, (letter) => letter.toLocaleUpperCase('es-PE'))
  const dateKey = `${appRenderDate.getFullYear()}-${String(appRenderDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  const todaysEvents = [...(day === 29 ? ['Reunión mensual con el cliente'] : []), 'Llamada diaria en el sitio de construcción', ...calendarEvents.filter((event) => event.date === dateKey).map((event) => event.title)]
  const saveCalendarEvent = () => {
    if (!calendarEventName.trim()) return
    setCalendarEvents((events) => [...events, { date: dateKey, title: calendarEventName.trim() }])
    setCalendarEventName('')
    setAddCalendarEvent(false)
  }
  const inform = (message: string) => setNotice(message)

  return (
    <div className="flowlu-shell">
      <header className="global-bar">
        <a className="flowlu-brand" href="#inicio" onClick={() => setActive('Inicio')}><span className="crm-brand-icon"><ContactRound size={23} strokeWidth={2} /></span><span>CRM Company</span></a>
        <button className="global-icon add-global" aria-label="Crear" onClick={() => inform('¿Qué quieres crear?')}><Plus size={21} /></button>
        <button className="global-icon search-global" aria-label="Buscar" onClick={() => setSearchOpen((open) => !open)}><Search size={19} /></button>
        {searchOpen && <input className="global-search-input" autoFocus placeholder="Buscar en CRM..." onKeyDown={(event) => { if (event.key === 'Escape') setSearchOpen(false) }} />}
        <div className="global-spacer" />
        <button className="date-display" aria-label={`${weekDay} ${day}`} aria-expanded={calendarOpen} onClick={() => setCalendarOpen((open) => !open)}><span>{weekDay}</span><strong>{day}</strong></button>
        <button className="visit-link" onClick={() => setCalendarOpen((open) => !open)}>Visitar el sitio de construcción<small>+{todaysEvents.length} eventos</small></button>
        {calendarOpen && <section className="calendar-popover"><header><span>{calendarDate}</span><button aria-label="Añadir evento" onClick={() => setAddCalendarEvent((open) => !open)}><Plus size={18} /></button></header>{addCalendarEvent && <div className="calendar-add-event"><input autoFocus placeholder="Nombre del evento" value={calendarEventName} onChange={(event) => setCalendarEventName(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') saveCalendarEvent() }} /><button onClick={saveCalendarEvent}>Guardar</button></div>}{todaysEvents.map((event, index) => <div className="calendar-event" key={`${event}-${index}`} title={event}>{event}</div>)}</section>}
        <div className="global-tools">
          <button aria-label="Correo" onClick={() => inform('Correo')}><Mail /></button><button aria-label="Notas" onClick={() => inform('Notas')}><MessageSquare /></button><button aria-label="Notificaciones" onClick={() => inform('Notificaciones')}><Bell /></button><button aria-label="Mensajes" onClick={() => inform('Mensajes')}><MessageSquare /></button><button aria-label="Ayuda" onClick={() => inform('Centro de ayuda')}><CircleHelp /></button>
        </div>
        <button className="upgrade-button" onClick={() => inform('Opciones de actualización')}>Actualización</button>
        <button className="account-button" aria-label="Perfil" onClick={() => setShowProfileSettings(true)}>E</button>
      </header>

      <aside className="side-rail" aria-label="Módulos">
        <nav>{sideItems.map(({ label, icon: Icon }) => <button key={label} className={`rail-item ${label === 'Chatbot' ? chatbotOpen ? 'rail-active' : '' : !showProfileSettings && !applicationsOpen && active === label.replace('\n', ' ') ? 'rail-active' : ''}`} onClick={() => { setApplicationsOpen(false); setShowProfileSettings(false); if (label === 'Chatbot') { setChatbotOpen(true); return } setChatbotOpen(false); setActive(label.replace('\n', ' ')) }}><Icon size={21} strokeWidth={2.1} /><span>{label.split('\n').map((part) => <span key={part}>{part}</span>)}</span></button>)}</nav>
        <button className="rail-lightning" aria-label="Acceso rápido" onClick={() => inform('Accesos rápidos')}><span>ϟ</span></button>
      </aside>

      <main className="workspace">
        {active !== 'Inicio' && active !== 'CRM' && active !== 'Proyectos' && active !== 'Grupos' && active !== 'Equipo' && active !== 'Finanzas' && active !== 'Procesos de negocio' && active !== 'Documentos' && <div className="page-toolbar">
          <h1>{showProfileSettings ? 'Eleyas' : active}</h1>
          {!showProfileSettings && active !== 'Tareas' && <><div className="dashboard-tabs"><button className={tab === 'Panel de bienvenida' ? 'tab-active' : ''} onClick={() => setTab('Panel de bienvenida')}>Panel de bienvenida</button><button className={tab === 'Análisis de mi negocio' ? 'tab-active' : ''} onClick={() => setTab('Análisis de mi negocio')}>Análisis de mi negocio</button><button className="tab-plus" aria-label="Añadir panel" onClick={() => inform('Nuevo panel')}><Plus size={18} /></button></div><div className="toolbar-actions"><button className="add-widget" onClick={() => inform('Selecciona los widgets que quieres agregar')}>Agregar widget</button><button className="toolbar-more" aria-label="Más opciones" onClick={() => inform('Opciones del panel')}><MoreVertical size={19} /></button></div></>}
        </div>}

        {active === 'CRM' && !showProfileSettings ? <CRMWorkspace onNotify={inform} initialSection={openCrmReports ? "Informes" : undefined} /> : active === 'Tareas' && !showProfileSettings ? <TaskWorkspace onNotify={inform} /> : !showProfileSettings && active !== 'Inicio' ? <ModuleWorkspace panel={active} onNotify={inform} onOpenReports={() => { setOpenCrmReports(true); setActive("CRM") }} /> : showProfileSettings ? <ProfileSettings onNotify={inform} /> : tab === 'Análisis de mi negocio' ? <BusinessAnalytics onNotify={inform} /> : <div className="dashboard-grid">
          <section className="welcome-card">
            <button className="widget-grip" aria-label="Mover widget"><Grid2X2 size={13} /></button>
            <h2>Bienvenido a CRM</h2>
            <p className="welcome-intro">CRM está diseñado para transformar la forma en que gestionas tu negocio. Aquí tienes unos sencillos pasos para empezar</p>
            <div className="setup-list">{setupSteps.map((step, index) => <article className="setup-step" key={step.title}><span className="step-number">{index + 1}</span><div className="step-content"><h3>{step.title}</h3><p>{step.description}</p><button onClick={() => { if (step.button === 'Completa tu perfil') setShowProfileSettings(true); else if (step.button === 'Añadir más usuarios') setInviteOpen(true); else if (step.button === 'Ver todas las aplicaciones') setApplicationsOpen(true); else inform(step.button) }}>{step.button}</button></div></article>)}</div>
            <section className="resources-section"><h2>Recursos</h2><div className="resource-grid">{resources.map((resource) => <article className="resource-card" key={resource.title}><button className="resource-open" aria-label={`Abrir ${resource.title}`} onClick={() => inform(resource.title)}><span>↗</span></button><h3>{resource.title}</h3><ul>{resource.links.map((link) => <li key={link}><button onClick={() => inform(link)}>{link}</button></li>)}</ul></article>)}</div></section>
          </section>

          <aside className="widget-column">
            <article className="tour-widget">
              <img src={tourImage} alt="Asesor de CRM mostrando el producto" />
              <div className="tour-shade" />
              <h2>Tour en vídeo de CRM</h2>
              <button className="widget-grip" aria-label="Mover widget"><Grid2X2 size={13} /></button>
              <button className="watch-button" onClick={() => setVideoOpen(true)}><Play size={13} fill="currentColor" /> Ver vídeo</button>
            </article>
            <article className="live-widget"><button className="widget-grip" aria-label="Mover widget"><Grid2X2 size={13} /></button><h2>Demo del producto en vivo</h2><div className="live-art"><div className="people-stack"><span className="person person-one">J</span><span className="person person-two">M</span><span className="person person-three">A</span></div><span className="video-orb"><Video size={30} fill="white" /></span><i className="live-notification" /></div><button className="subtle-button" onClick={() => inform('Reserva tu plaza para la demo')}>Reserva tu plaza</button></article>
            <article className="mobile-widget"><button className="widget-grip" aria-label="Mover widget"><Grid2X2 size={13} /></button><h2>Aplicación móvil CRM</h2><div className="qr-pair"><div><QrPattern variant={0} /><b>●</b></div><div><QrPattern variant={1} /><b>◉</b></div></div><div className="phone-mock"><div className="phone-island" /><div className="phone-status">9:41 <span>▮ ▴ ▰</span></div><div className="phone-user"><span>👩🏻</span><strong>Widgets</strong><span>•••</span></div><div className="phone-card"><small>September</small><strong>$ 213,615</strong><div className="phone-progress"><i /></div><div className="phone-stats"><span>Income<br /><b>$ 289,373</b></span><span>Expenses<br /><b>$ 75,758</b></span></div></div><div className="phone-task">My tasks <b>204</b><span>＋</span></div></div><div className="store-badge"><Smartphone size={21} /><span><br />Android</span></div></article>
          </aside>
        </div>}
        <footer className="workspace-footer"><span>CRM · Espacio de trabajo</span><button onClick={() => inform('Más información')}>Ayuda <CircleHelp size={13} /></button></footer>
      </main>
      {notice && <div className="toast" role="status">{notice}<button aria-label="Cerrar" onClick={() => setNotice('')}><X size={14} /></button></div>}
      {inviteOpen && <InviteUserPanel onClose={() => setInviteOpen(false)} onNotify={inform} />}
      {applicationsOpen && <ApplicationsSettings onClose={() => setApplicationsOpen(false)} onNotify={inform} />}
      {chatbotOpen && <ChatbotWidget onClose={() => setChatbotOpen(false)} />}
      {videoOpen && <div className="tour-video-overlay" onMouseDown={event => { if (event.target === event.currentTarget) setVideoOpen(false) }}><section role="dialog" aria-modal="true" aria-label="Tour en vídeo de CRM"><header><h2>Tour en vídeo de CRM</h2><a href="https://www.youtube.com/watch?v=YSb7wuel69A" target="_blank" rel="noreferrer">Abrir en YouTube</a><button aria-label="Cerrar vídeo" onClick={() => setVideoOpen(false)}><X size={20} /></button></header><iframe src={`https://www.youtube.com/embed/YSb7wuel69A?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`} title="Aprende a usar el CRM de HubSpot" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" loading="eager" allowFullScreen /></section></div>}
    </div>
  )
}

export default App

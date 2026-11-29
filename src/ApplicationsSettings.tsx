import { useMemo, useState } from 'react'
import {
  Activity,
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  CreditCard,
  FileText,
  FolderKanban,
  GitBranch,
  Grid2X2,
  Headphones,
  Mail,
  MessageCircle,
  Network,
  Phone,
  Puzzle,
  Search,
  ShieldCheck,
  ShoppingBag,
  Users,
  Wallet,
  X,
} from 'lucide-react'
import './ApplicationsSettings.css'
import SystemSettings from './SystemSettings'

type AppCategory = 'Módulos básicos' | 'Integraciones' | 'Recursos Humanos' | 'Complementos'
type CatalogItem = { name: string; category: AppCategory; installed: boolean; icon: typeof Grid2X2 }

const modules: CatalogItem[] = [
  { name: 'Proyectos', category: 'Módulos básicos', installed: true, icon: FolderKanban },
  { name: 'Tareas', category: 'Módulos básicos', installed: true, icon: Check },
  { name: 'CRM', category: 'Módulos básicos', installed: true, icon: Users },
  { name: 'Mensajero', category: 'Módulos básicos', installed: true, icon: MessageCircle },
  { name: 'Finanzas', category: 'Módulos básicos', installed: true, icon: CircleDollarSign },
  { name: 'Calendario', category: 'Módulos básicos', installed: true, icon: CalendarDays },
  { name: 'Importación CSV', category: 'Integraciones', installed: true, icon: ArrowDownToLine },
  { name: 'Correo electrónico', category: 'Integraciones', installed: true, icon: Mail },
  { name: 'Telefonía', category: 'Integraciones', installed: false, icon: Phone },
  { name: 'Tilda', category: 'Integraciones', installed: false, icon: Puzzle },
  { name: 'Calendly', category: 'Integraciones', installed: false, icon: CalendarDays },
  { name: 'Mailchimp', category: 'Integraciones', installed: false, icon: Mail },
  { name: 'Slack', category: 'Integraciones', installed: false, icon: MessageCircle },
  { name: 'Jivo', category: 'Integraciones', installed: false, icon: MessageCircle },
  { name: 'Bitbucket', category: 'Integraciones', installed: false, icon: GitBranch },
  { name: 'GitLab', category: 'Integraciones', installed: false, icon: GitBranch },
  { name: 'UseResponse', category: 'Integraciones', installed: false, icon: MessageCircle },
  { name: 'Comunicaciones', category: 'Integraciones', installed: false, icon: Headphones },
  { name: 'Zoom', category: 'Integraciones', installed: false, icon: Activity },
  { name: 'Grupos', category: 'Recursos Humanos', installed: true, icon: Users },
  { name: 'Gestión de ausencias', category: 'Recursos Humanos', installed: false, icon: CalendarDays },
  { name: 'Estructura organizativa', category: 'Recursos Humanos', installed: true, icon: Network },
  { name: 'Archivos', category: 'Complementos', installed: true, icon: FileText },
  { name: 'Indicador de tarea', category: 'Complementos', installed: false, icon: Activity },
  { name: 'Productos y servicios', category: 'Complementos', installed: true, icon: ShoppingBag },
  { name: 'Problemas', category: 'Complementos', installed: false, icon: ShieldCheck },
  { name: 'Listas de registros', category: 'Complementos', installed: true, icon: Grid2X2 },
  { name: 'Mapas mentales', category: 'Complementos', installed: false, icon: Network },
  { name: 'Base de conocimientos', category: 'Complementos', installed: true, icon: BookOpen },
  { name: 'Proyectos ágiles', category: 'Complementos', installed: false, icon: Activity },
  { name: 'Control de tiempo', category: 'Complementos', installed: false, icon: Clock3 },
  { name: 'Portal del cliente', category: 'Complementos', installed: true, icon: Users },
  { name: 'Onboarding', category: 'Complementos', installed: false, icon: ArrowRight },
  { name: 'Formularios web', category: 'Complementos', installed: false, icon: FileText },
  { name: 'Notas', category: 'Complementos', installed: true, icon: FileText },
  { name: 'Presupuesto', category: 'Complementos', installed: false, icon: CircleDollarSign },
  { name: 'Fondo de anticipos', category: 'Complementos', installed: false, icon: Wallet },
  { name: 'Documentos', category: 'Complementos', installed: true, icon: FileText },
  { name: 'Procesos de negocio', category: 'Complementos', installed: true, icon: BriefcaseBusiness },
  { name: 'Préstamos recibidos', category: 'Complementos', installed: false, icon: Wallet },
  { name: 'Cuentas por Pagar y por Cobrar', category: 'Complementos', installed: false, icon: CreditCard },
  { name: 'Activos', category: 'Complementos', installed: false, icon: CircleDollarSign },
]

const categories = ['Todo', 'Módulos básicos', 'Integraciones', 'Recursos Humanos', 'Complementos']

const plans = [
  { name: 'Free', description: 'Para freelancers y equipos pequeños: un espacio sencillo para probar sin compromiso.', price: '$0', caption: 'Gratis para siempre', features: ['Gestión de contactos', 'Tareas y proyectos', 'Facturas y presupuestos', 'Base de conocimientos'] },
  { name: 'Essential', description: 'Para equipos en crecimiento: supera el seguimiento básico y gestiona el trabajo con clientes con confianza.', price: '$12', caption: 'Total $12/mes', features: ['Seguimiento de tiempo', 'Portal de clientes', 'Gantt y sprints', 'Pagos en línea'] },
  { name: 'Advanced', description: 'Para empresas medianas: gestiona proyectos y finanzas complejos con mayor control.', price: '$22', caption: 'Total $22/mes', features: ['Automatización de flujo de trabajo y ventas', 'Base de conocimientos externa', 'Multimoneda', 'Branding y campos de fórmula'], popular: true },
  { name: 'Ultimate', description: 'Para organizaciones en crecimiento: unifica proyectos y finanzas en un sistema adaptable a las necesidades.', price: '$32', caption: 'Total $32/mes', features: ['Automatización de nivel empresarial', 'White-label', 'Analíticas avanzadas'] },
]

export default function ApplicationsSettings({ onClose, onNotify }: { onClose: () => void; onNotify: (message: string) => void }) {
  const [tab, setTab] = useState('Aplicaciones')
  const [category, setCategory] = useState('Todo')
  const [search, setSearch] = useState('')
  const [installedMap, setInstalledMap] = useState<Record<string, boolean>>(() => Object.fromEntries(modules.map((module) => [module.name, module.installed])))
  const [selectedApp, setSelectedApp] = useState<CatalogItem | null>(null)
  const [annual, setAnnual] = useState(false)
  const [compareOpen, setCompareOpen] = useState(false)

  const filteredModules = useMemo(() => modules.filter((module) => (category === 'Todo' || module.category === category) && module.name.toLocaleLowerCase('es-PE').includes(search.toLocaleLowerCase('es-PE'))), [category, search])

  const toggleModule = (module: CatalogItem) => {
    const nextInstalled = !installedMap[module.name]
    setInstalledMap((current) => ({ ...current, [module.name]: nextInstalled }))
    setSelectedApp(null)
    onNotify(nextInstalled ? `${module.name} se instaló` : `${module.name} se desactivó`)
  }

  return <div className="applications-overlay">
    <header className="applications-header"><div className="applications-title-wrap"><button className="applications-close" aria-label="Volver al panel" onClick={onClose}><ArrowLeft size={17} /></button><h1>Ajustes</h1></div><nav className="applications-tabs">{['Aplicaciones', 'Mi suscripción', 'Configuración del sistema'].map((item) => <button key={item} className={tab === item ? 'applications-tab-active' : ''} onClick={() => setTab(item)}>{item}</button>)}</nav><label className="application-search"><input placeholder="Buscar" value={search} onChange={(event) => setSearch(event.target.value)} /><Search size={16} /></label><button className="applications-exit" aria-label="Cerrar ajustes" onClick={onClose}><X size={17} /></button></header>

    {tab === 'Aplicaciones' && <div className="applications-layout"><aside className="application-categories"><nav>{categories.map((item) => <button key={item} className={category === item ? 'category-active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</nav></aside><main className="application-catalog">{categories.filter((item) => item === 'Todo' ? false : category === 'Todo' || category === item).map((section) => {
      const sectionModules = filteredModules.filter((module) => module.category === section)
      if (!sectionModules.length) return null
      return <section className="application-section" key={section}><h2>{section}</h2><div className="application-cards">{sectionModules.map((module, index) => {
        const Icon = module.icon
        const installed = installedMap[module.name]
        return <button key={module.name} className={`application-card ${installed ? '' : 'app-not-installed'}`} onClick={() => setSelectedApp(module)}><span className={`application-icon icon-tone-${index % 5}`}><Icon size={20} strokeWidth={2.2} /></span><ChevronRight className="app-card-chevron" size={18} /><span className="application-name">{module.name}</span><span className={installed ? 'application-installed' : 'application-inactive'}>{installed ? 'Instalado' : 'No activo'}</span></button>
      })}</div></section>
    })}</main></div>}

    {tab === 'Mi suscripción' && <main className="subscription-page"><div className="subscription-summary"><article><Users size={34} /><span><b>Puesto</b><small>1 en uso, 15 total</small></span></article><article className="trial-summary"><CalendarDays size={34} /><span><b>7 días</b><small>Hasta el final del período de prueba　 <a>Invita a un colega y gana +7 días</a></small></span><button onClick={() => onNotify('Invitar a un colega')}>♙ Invitar</button></article></div><section className="plans-panel"><header><h2>Planes tarifarios</h2><div className="billing-toggle"><button className={!annual ? 'billing-selected' : ''} onClick={() => setAnnual(false)}>1 Mes</button><button className={annual ? 'billing-selected' : ''} onClick={() => setAnnual(true)}>1 Año <b>-25%</b></button></div></header><div className="plans-grid">{plans.map((plan) => <article className="plan-card" key={plan.name}><h3>{plan.name}{plan.popular && <span>Popular</span>}</h3><p>{plan.description}</p><div className="plan-price"><strong>{plan.price}</strong>{plan.price !== '$0' && <b> por puesto/mes</b>}</div><small className="plan-caption">{plan.name === 'Free' ? plan.caption : annual ? `Total ${plan.price} × 12/mes · 25% dto.` : plan.caption}</small><button onClick={() => onNotify(`${plan.name}: selección de plan`)}>Elegir</button><p className="plan-features-title">{plan.name === 'Free' ? 'Funcionalidades clave' : `Todo lo de ${plans[plans.indexOf(plan) - 1]?.name ?? 'Free'} +`}</p><ul>{plan.features.map((feature) => <li key={feature}><Check size={13} />{feature}</li>)}</ul></article>)}</div><button className="compare-plans" onClick={() => setCompareOpen((open) => !open)}>Comparar planes <ChevronDown size={16} /></button>{compareOpen && <div className="plan-comparison"><span>Contactos y ventas</span><span>Gestión de proyectos</span><span>Automatizaciones</span><span>Soporte prioritario</span></div>}</section></main>}

    {tab === 'Configuración del sistema' && <SystemSettings onNotify={onNotify} />}

    {selectedApp && <><button className="application-detail-scrim" aria-label="Cerrar detalle" onClick={() => setSelectedApp(null)} /><aside className="application-detail"><header><button aria-label="Cerrar detalle" onClick={() => setSelectedApp(null)}><X size={17} /></button><h2>{selectedApp.name}</h2></header><div className="application-detail-body"><span className="application-icon detail-icon"><selectedApp.icon size={24} /></span><p>{selectedApp.category}</p><span className={installedMap[selectedApp.name] ? 'application-installed' : 'application-inactive'}>{installedMap[selectedApp.name] ? 'Instalado' : 'No activo'}</span><p className="app-description">Añade {selectedApp.name} a tu espacio de trabajo y configura quién puede usar este módulo.</p><button className="app-toggle" onClick={() => toggleModule(selectedApp)}>{installedMap[selectedApp.name] ? 'Desactivar aplicación' : 'Instalar aplicación'}</button></div></aside></>}
  </div>
}

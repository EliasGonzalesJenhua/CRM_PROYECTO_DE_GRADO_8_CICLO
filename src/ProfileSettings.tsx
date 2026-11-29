import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import {
  Bell,
  Camera,
  ChevronDown,
  Code2,
  Eye,
  Link2,
  LockKeyhole,
  MonitorSmartphone,
  Save,
  Settings2,
  Shield,
  Smartphone,
  UserRound,
  UserRoundCog,
  X,
} from 'lucide-react'
import './ProfileSettings.css'

type PermissionItem = { name: string; roles: string[]; initial?: string }
type PermissionGroup = { title: string; items: PermissionItem[] }

const permissionGroups: PermissionGroup[] = [
  { title: 'Integraciones', items: [
    { name: 'Importación CSV', roles: ['Acceso denegado', 'Administrador', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Correo electrónico', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
  ] },
  { title: 'Recursos Humanos', items: [
    { name: 'Grupos', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Estructura organizativa', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Gerente', 'Heredar del grupo'], initial: 'Administrador' },
  ] },
  { title: 'Complementos', items: [
    { name: 'Tareas', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'CRM', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Proyectos', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Gerente del proyecto', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Finanzas', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Jefe del Departamento de Ventas', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Equipo', roles: ['Heredar grupo', 'Acceso denegado', 'Acceso concedido', 'Heredar del grupo'], initial: 'Heredar del grupo' },
    { name: 'Calendario', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Aplicaciones', roles: ['Acceso denegado', 'Administrador', 'Desarrollador', 'Editor de Contenido', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Mensajero', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Archivos', roles: ['Acceso denegado', 'Administrador', 'Ejecutor', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Productos y servicios', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Tendero', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Listas de registros', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Base de conocimiento', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Portal del cliente', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Notas', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Proceso de negocio', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
    { name: 'Documentos', roles: ['Acceso denegado', 'Administrador', 'Empleado', 'Heredar del grupo'], initial: 'Administrador' },
  ] },
]

const apiModules = ['Tareas', 'CRM', 'Proyectos', 'Grupos', 'Finanzas', 'Equipo', 'Calendario', 'Productos y servicios', 'Campos personalizados', 'Listas de registros', 'Base de conocimientos', 'Correo electrónico', 'Procesos de negocio', 'Estructura organizativa', 'Mensajero', 'Notas']

const settingsMenu = [
  { label: 'Cuenta', icon: UserRound },
  { label: 'Perfil', icon: UserRoundCog },
  { label: 'Derechos de acceso a los módulos', icon: LockKeyhole },
  { label: 'Apariencia', icon: Settings2 },
  { label: 'Cambiar la contraseña', icon: Shield },
  { label: 'Configurar notificaciones', icon: Bell },
  { label: 'Dispositivos', icon: MonitorSmartphone },
  { label: 'Servicios relacionados', icon: Link2 },
  { label: 'Configuración de API', icon: Code2 },
]

type ApiKey = { name: string; key: string; modules: string[]; created: string }

function FormField({ label, placeholder = '', value, type = 'text' }: { label: string; placeholder?: string; value?: string; type?: string }) {
  return <label className="profile-field"><span>{label}</span><input type={type} placeholder={placeholder} defaultValue={value} /></label>
}

export default function ProfileSettings({ onNotify }: { onNotify: (message: string) => void }) {
  const [section, setSection] = useState('Cuenta')
  const [permissions, setPermissions] = useState<Record<string, string>>(() => Object.fromEntries(permissionGroups.flatMap((group) => group.items.map((item) => [item.name, item.initial ?? item.roles[0]]))))
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [keyName, setKeyName] = useState('')
  const [selectedModules, setSelectedModules] = useState<string[]>([])
  const [savedTheme, setSavedTheme] = useState('Oscuro')
  const [profilePhoto, setProfilePhoto] = useState(() => localStorage.getItem('crm-profile-photo') ?? '')
  const [photoMenuOpen, setPhotoMenuOpen] = useState(false)
  const profilePhotoInput = useRef<HTMLInputElement>(null)

  const selectProfilePhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      onNotify('Selecciona un archivo de imagen')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      onNotify('La imagen debe pesar menos de 5 MB')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result !== 'string') return
      const imageData = reader.result
      const image = new Image()
      image.onload = () => {
        const edge = 512
        const scale = Math.min(1, edge / Math.max(image.width, image.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(image.width * scale))
        canvas.height = Math.max(1, Math.round(image.height * scale))
        canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height)
        const compressedPhoto = canvas.toDataURL('image/jpeg', 0.86)
        try {
          localStorage.setItem('crm-profile-photo', compressedPhoto)
          setProfilePhoto(compressedPhoto)
          setPhotoMenuOpen(false)
        } catch {
          onNotify('No se pudo guardar la foto en este navegador')
        }
      }
      image.onerror = () => onNotify('No se pudo abrir esa imagen')
      image.src = imageData
    }
    reader.readAsDataURL(file)
    event.target.value = ''
  }


  const saveApiKey = () => {
    if (!keyName.trim()) return
    const key = `flw_${Math.random().toString(36).slice(2, 6)}_••••••••••••`
    setApiKeys((current) => [...current, { name: keyName.trim(), key, modules: selectedModules, created: new Intl.DateTimeFormat('es-PE').format(new Date()) }])
    setKeyName('')
    setSelectedModules([])
    setDrawerOpen(false)
    onNotify('La clave API se creó correctamente')
  }

  const renderAccount = () => <>
    <div className="settings-form-body account-form">
      <FormField label="Iniciar sesión (Correo electrónico)" value="gonzalesjenhua@gmail.com" type="email" />
      <div className="profile-form-row three"><FormField label="Nombre" value="Eleyas" /><FormField label="Segundo nombre" /><FormField label="Apellido" /></div>
      <FormField label="Fecha de nacimiento" type="date" />
      <label className="profile-field"><span>Idioma</span><select defaultValue="Español"><option>Español</option><option>English</option><option>Português</option></select><ChevronDown className="select-chevron" size={14} /></label>
      <div className="profile-field timezone-field"><span>Huso horario</span><label className="inline-check"><input type="checkbox" defaultChecked /> Zona horaria detectada automáticamente</label><select disabled defaultValue="(UTC -05:00) Lima"><option>(UTC -05:00) Lima</option></select><ChevronDown className="timezone-chevron" size={14} /></div>
    </div>
    <div className="settings-form-footer"><button className="settings-primary" onClick={() => onNotify('Datos de la cuenta guardados')}><Save size={14} /> Guardar</button></div>
  </>

  const renderProfile = () => <>
    <div className="settings-form-body profile-detail-form">
      <FormField label="Posición principal" value="gerente general (Compañía)" />
      <FormField label="Móvil" value="🇺🇸  +1 201-555-0123" />
      <FormField label="Teléfono del trabajo" value="🇵🇪  +51 925 891 444" />
      <FormField label="Número interno" placeholder="Introduce tu número de teléfono" />
      <FormField label="Sitio web" placeholder="https://" />
      <FormField label="Correo personal" placeholder="ejemplo@empresa.com" type="email" />
      <label className="profile-field"><span>Acerca de mí</span><textarea rows={4} /></label>
      <h3 className="social-heading">Redes sociales</h3>
      {['Skype', 'Telegram', 'Facebook', 'Instagram', 'Linkedin'].map((network) => <FormField key={network} label={network} placeholder="Nickname" />)}
    </div>
    <div className="settings-form-footer"><button className="settings-primary" onClick={() => onNotify('Perfil guardado')}><Save size={14} /> Guardar</button></div>
  </>

  const renderPermissions = () => <div className="permission-body">{permissionGroups.map((group) => <section className="permission-group" key={group.title}><h3>{group.title}</h3><div className="permission-list">{group.items.map((item) => <label className="permission-row" key={item.name}><span>{item.name}</span><select value={permissions[item.name]} onChange={(event) => setPermissions((current) => ({ ...current, [item.name]: event.target.value }))}>{item.roles.map((role) => <option key={role}>{role}</option>)}</select></label>)}</div></section>)}<div className="settings-form-footer permission-footer"><button className="settings-primary" onClick={() => onNotify('Permisos actualizados')}><Save size={14} /> Guardar permisos</button></div></div>

  const renderAppearance = () => <div className="settings-form-body appearance-body"><span className="settings-label">Tema</span><div className="theme-cards">{['Claro', 'Oscuro', 'Tema oscuro (Beta)'].map((theme) => <button key={theme} className={`theme-option ${savedTheme === theme ? 'theme-selected' : ''}`} onClick={() => setSavedTheme(theme)}><span className={`theme-preview ${theme === 'Claro' ? 'preview-light' : theme === 'Oscuro' ? 'preview-dark' : 'preview-black'}`}><i /><i /><i /></span><span>{theme}</span></button>)}</div><div className="appearance-section"><h3>General</h3><label className="inline-check"><input type="checkbox" /> <span><b>Navegación rápida (Beta)</b><small>Cambiar entre secciones sin recargar la página</small></span></label></div><div className="appearance-columns"><div><h3>Tareas</h3><label className="inline-check"><input type="checkbox" /> Mostrar la pestaña “Plantillas”</label></div><div><h3>Calendario</h3><label className="inline-check"><input type="checkbox" /> Añadir al menú</label><label className="inline-check"><input type="checkbox" defaultChecked /> Agregar widget de calendario</label></div></div><div className="appearance-section"><h3>Correo electrónico</h3><label className="inline-check"><input type="checkbox" defaultChecked /> Añadir al menú</label><label className="inline-check"><input type="checkbox" defaultChecked /> Agregar widget de correo</label></div><div className="settings-form-footer"><button className="settings-primary" onClick={() => onNotify('Apariencia guardada')}><Save size={14} /> Guardar</button></div></div>

  const renderPassword = () => <><div className="settings-form-body password-body">{['Contraseña actual', 'Nueva contraseña', 'Confirmar nueva contraseña'].map((label) => <label className="profile-field" key={label}><span>{label} <b className="required">*</b></span><div className="password-input"><input type="password" placeholder={label === 'Contraseña actual' ? 'Ingrese su contraseña actual' : label} /><Eye size={16} /></div></label>)}</div><div className="settings-form-footer"><button className="settings-primary" onClick={() => onNotify('Completa los campos para cambiar tu contraseña')}>Cambiar la contraseña</button></div></>

  const renderNotifications = () => {
    const groups = [
      { title: 'Tareas', items: ['El escenario ha cambiado', 'Se ha establecido una nueva tarea', 'Has sido añadido como colaborador', 'Se le ha añadido como observador', 'Se ha cambiado la persona responsable', 'La prioridad de la tarea cambió', 'Se ha añadido un comentario a la tarea', 'Plazo de la tarea actualizado'] },
      { title: 'CRM', items: ['Opportunity created', 'Usted ha sido designado responsable', 'Opportunity stage changed', 'New comment on an opportunity', 'El estado de la oportunidad ha cambiado', 'Nuevo mensaje de oportunidad'] },
      { title: 'Proyectos', items: ['Has sido añadido/a al equipo', 'Has sido asignado/a como Gerente o Asistente del Gerente', 'Comentarios sobre el proyecto', 'Etapa del proyecto actualizada'] },
      { title: 'Grupos', items: ['Te han añadido al grupo', 'Usted ha sido designado como administrador'] },
      { title: 'Finanzas', items: ['Solicitud de aprobación de factura', 'Aviso de aprobación de factura', 'Se ha añadido un comentario a la factura', 'Recibo de pago en la factura'] },
      { title: 'Equipo', items: ['Invitación enviada', 'Activación y desactivación de invitaciones mediante enlace'] },
      { title: 'Calendario', items: ['Nuevos participantes en los eventos', 'El acceso al calendario está abierto', 'Los derechos de acceso han cambiado'] },
      { title: 'Procesos de negocio', items: ['Nueva tarea de proceso empresarial', 'Completar una tarea de proceso de negocio'] },
      { title: 'Mensajero', items: ['Nuevo comentario en el chat externo'] },
      { title: 'General', items: ['Feed de actividades (widget)', 'Me gusta'] },
    ]
    return <div className="settings-form-body notifications-body"><label className="inline-check"><input type="checkbox" /> Notificar por correo electrónico</label><label className="inline-check"><input type="checkbox" /> Ocultar notificaciones leídas</label><div className="push-notice"><Bell size={18} /><span><b>Notificaciones push bloqueadas</b><small>Haz clic en el icono de configuración de tu navegador y permite las notificaciones.</small></span></div><div className="notification-grid">{groups.map((group) => <section key={group.title}><h3>{group.title}</h3>{group.items.map((item) => <label className="inline-check" key={item}><input type="checkbox" defaultChecked /> {item}</label>)}</section>)}</div><div className="settings-form-footer"><button className="settings-primary" onClick={() => onNotify('Preferencias de notificación guardadas')}><Save size={14} /> Guardar</button></div></div>
  }

  const renderApi = () => <div className="api-body"><div className="api-table-wrap"><table className="api-table"><thead><tr><th>Nombre</th><th>Clave API</th><th>Último uso</th><th>Fecha de creación</th><th>Derechos</th></tr></thead><tbody>{apiKeys.length === 0 ? <tr><td colSpan={5} className="api-empty">No se encontraron resultados</td></tr> : apiKeys.map((api) => <tr key={api.key}><td>{api.name}</td><td className="api-key-value">{api.key}</td><td>—</td><td>{api.created}</td><td>{api.modules.join(', ') || 'Sin módulos'}</td></tr>)}</tbody></table></div></div>

  const renderOther = () => <div className="settings-form-body other-settings"><div className="other-icon"><Smartphone size={24} /></div><h3>{section}</h3><p>Administra aquí las opciones de {section.toLocaleLowerCase('es-PE')} de tu cuenta.</p><button className="settings-primary" onClick={() => onNotify(`${section} actualizado`)}><Save size={14} /> Guardar cambios</button></div>

  return <div className="profile-settings">
    <aside className="profile-side-card">
      <div className={`profile-big-avatar ${profilePhoto ? 'has-photo' : ''}`} style={profilePhoto ? { backgroundImage: `url(${profilePhoto})` } : undefined}>{!profilePhoto && 'E'}<button aria-label="Opciones de foto" onClick={() => setPhotoMenuOpen((open) => !open)}><Camera size={19} /></button>{photoMenuOpen && <div className="profile-photo-menu"><button onClick={() => profilePhotoInput.current?.click()}>Reemplazar foto</button>{profilePhoto && <button onClick={() => { localStorage.removeItem('crm-profile-photo'); setProfilePhoto(''); setPhotoMenuOpen(false) }}>Eliminar</button>}</div>}<input ref={profilePhotoInput} className="profile-photo-input" type="file" accept="image/*" onChange={selectProfilePhoto} /></div>
      <nav>{settingsMenu.map(({ label, icon: Icon }) => <button className={section === label ? 'profile-menu-active' : ''} key={label} onClick={() => setSection(label)}><Icon size={17} strokeWidth={1.9} /><span>{label}</span></button>)}</nav>
    </aside>
    <section className="profile-settings-panel">
      <header className="profile-panel-header"><h2>{section}</h2>{section === 'Configuración de API' && <button className="settings-primary api-add-button" onClick={() => setDrawerOpen(true)}>Añadir</button>}</header>
      {section === 'Cuenta' && renderAccount()}
      {section === 'Perfil' && renderProfile()}
      {section === 'Derechos de acceso a los módulos' && renderPermissions()}
      {section === 'Apariencia' && renderAppearance()}
      {section === 'Cambiar la contraseña' && renderPassword()}
      {section === 'Configurar notificaciones' && renderNotifications()}
      {section === 'Configuración de API' && renderApi()}
      {['Dispositivos', 'Servicios relacionados'].includes(section) && renderOther()}
    </section>
    {drawerOpen && <><button className="api-drawer-scrim" aria-label="Cerrar panel" onClick={() => setDrawerOpen(false)} /><aside className="api-drawer"><header><button className="drawer-close" aria-label="Cerrar" onClick={() => setDrawerOpen(false)}><X size={17} /></button><h2>Creación</h2></header><div className="api-drawer-content"><label className="profile-field"><span>Nombre <b className="required">*</b></span><input autoFocus value={keyName} onChange={(event) => setKeyName(event.target.value)} /></label><p className="drawer-instruction">Marque los módulos a los que necesita acceder</p><div className="api-module-list">{apiModules.map((module) => <label className="inline-check" key={module}><input type="checkbox" checked={selectedModules.includes(module)} onChange={(event) => setSelectedModules((current) => event.target.checked ? [...current, module] : current.filter((item) => item !== module))} /> {module}</label>)}</div></div><footer><button className="settings-primary" disabled={!keyName.trim()} onClick={saveApiKey}>Guardar</button><button className="drawer-cancel" onClick={() => setDrawerOpen(false)}>Cancelar</button></footer></aside></>}
  </div>
}

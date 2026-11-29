import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { Camera, ChevronDown, Eye, X } from 'lucide-react'
import './InviteUserPanel.css'

const inviteTabs = ['Invitación Completa', 'Invitación Rápida', 'En Masa', 'Por Enlace']
const inviteModules = ['Importación CSV', 'Correo electrónico', 'Grupos', 'Estructura organizativa', 'Tareas', 'CRM', 'Proyectos', 'Finanzas', 'Equipo', 'Calendario', 'Aplicaciones', 'Mensajero', 'Archivos', 'Productos y servicios', 'Listas de registros', 'Base de conocimiento', 'Portal del cliente', 'Notas', 'Proceso de negocio', 'Documentos']
const accessOptions = ['Acceso denegado', 'Administrador', 'Empleado', 'Gerente', 'Heredar del grupo']

export default function InviteUserPanel({ onClose, onNotify }: { onClose: () => void; onNotify: (message: string) => void }) {
  const [activeTab, setActiveTab] = useState(inviteTabs[0])
  const [rightsOpen, setRightsOpen] = useState(false)
  const [canLogin, setCanLogin] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const [password, setPassword] = useState('')
  const [inviteEmail, setInviteEmail] = useState('')
  const [generatedLink, setGeneratedLink] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState('')
  const [photoMenuOpen, setPhotoMenuOpen] = useState(false)
  const photoInputRef = useRef<HTMLInputElement>(null)

  const makePassword = () => {
    const chars = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#'
    const next = Array.from({ length: 14 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    setPassword(next)
  }

  const sendInvite = () => {
    if (activeTab === 'Invitación Completa' && !inviteEmail.trim()) {
      onNotify('Ingresa el correo electrónico del usuario')
      return
    }
    onClose()
    onNotify(activeTab === 'Por Enlace' ? 'Enlace de invitación copiado' : 'Invitación preparada correctamente')
  }

  const selectPhoto = (event: ChangeEvent<HTMLInputElement>) => {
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
      if (typeof reader.result === 'string') setAvatarUrl(reader.result)
      setPhotoMenuOpen(false)
    }
    reader.readAsDataURL(file)
    event.target.value = ''
  }

  return <>
    <button className="invite-scrim" aria-label="Cerrar invitación" onClick={onClose} />
    <aside className="invite-drawer" aria-label="Invitar usuario">
      <header className="invite-header"><button className="invite-close" aria-label="Cerrar" onClick={onClose}><X size={18} /></button><h2>Invitar usuario</h2></header>
      <nav className="invite-tabs">{inviteTabs.map((tab) => <button key={tab} className={activeTab === tab ? 'invite-tab-active' : ''} onClick={() => setActiveTab(tab)}>{tab}</button>)}</nav>
      <div className="invite-scroll-area">
        {activeTab === 'Invitación Completa' && <>
          <div className="invite-quota">Te quedan :count por asignar (1 en uso, 15 en total).<br />Tienes 14 asientos disponibles. Adminístralos en Mi suscripción.</div>
          <div className="invite-form">
            <label className="invite-field"><span>Nombre</span><input /></label>
            <label className="invite-field"><span>Apellido</span><input /></label>
            <label className="invite-field"><span>Correo electrónico <b>*</b></span><input type="email" value={inviteEmail} onChange={(event) => setInviteEmail(event.target.value)} /></label>
            <label className="invite-field"><span>Teléfono</span><div className="invite-phone"><span>🇺🇸⌄</span><input placeholder="+1 201-555-0123" /></div></label>
            <div className={`invite-avatar ${avatarUrl ? 'has-photo' : ''}`} style={avatarUrl ? { backgroundImage: `url(${avatarUrl})` } : undefined}>
              <button aria-label="Opciones de foto" onClick={() => setPhotoMenuOpen((open) => !open)}><Camera size={19} /></button>
              {photoMenuOpen && <div className="invite-photo-menu"><button onClick={() => photoInputRef.current?.click()}>Reemplazar foto</button>{avatarUrl && <button onClick={() => { setAvatarUrl(''); setPhotoMenuOpen(false) }}>Eliminar</button>}</div>}
              <input ref={photoInputRef} className="invite-photo-input" type="file" accept="image/*" onChange={selectPhoto} />
            </div>
            <label className="invite-field invite-position"><span>Cargo</span><select defaultValue=""><option value=""></option>{['Administrador', 'Empleado', 'Gerente', 'Gerente del proyecto', 'Jefe del Departamento de Ventas', 'Desarrollador', 'Editor de Contenido', 'Ejecutor', 'Tendero'].map((role) => <option key={role}>{role}</option>)}</select><ChevronDown size={14} /></label>
            <label className="invite-field invite-password"><span>Establecer contraseña <b>*</b></span><div><input type="password" value={password} placeholder="••••••••••••" onChange={(event) => setPassword(event.target.value)} /><Eye size={15} /></div></label>
            <button className="generate-password" onClick={makePassword}>Generar contraseña</button>
            <label className="invite-check"><input type="checkbox" checked={canLogin} onChange={(event) => setCanLogin(event.target.checked)} /> Puede iniciar sesión</label>
            <label className="invite-check admin-check"><input type="checkbox" checked={isAdmin} onChange={(event) => setIsAdmin(event.target.checked)} /> Administrador</label>
            <button className={`rights-toggle ${rightsOpen ? 'rights-expanded' : ''}`} onClick={() => setRightsOpen((open) => !open)}><span>Derechos de acceso</span><ChevronDown size={17} /></button>
            {rightsOpen && <div className="invite-rights-grid">{inviteModules.map((module) => <label key={module}><span>{module}</span><select defaultValue="Heredar del grupo">{accessOptions.map((option) => <option key={option}>{option}</option>)}</select></label>)}</div>}
          </div>
        </>}
        {activeTab === 'Invitación Rápida' && <div className="quick-invite"><p>Envía una invitación rápida a tus colegas.</p><label className="invite-field"><span>Correos electrónicos</span><textarea placeholder="nombre@empresa.com, otro@empresa.com" rows={5} /></label><label className="invite-check"><input type="checkbox" defaultChecked /> Puede iniciar sesión</label></div>}
        {activeTab === 'En Masa' && <div className="bulk-invite"><h3>Invita a varios usuarios</h3><p>Carga un archivo CSV con los nombres y correos electrónicos de tu equipo.</p><label className="csv-drop">Seleccionar archivo CSV<input type="file" accept=".csv,text/csv" /></label><small>El archivo debe incluir una columna de correo electrónico.</small></div>}
        {activeTab === 'Por Enlace' && <div className="link-invite"><h3>Invitar mediante un enlace</h3><p>Comparte un enlace para que tus colegas puedan unirse al espacio de trabajo.</p>{generatedLink && <code>https://flowlu.local/invite/equipo-nova</code>}<button className="generate-password" onClick={() => setGeneratedLink(true)}>{generatedLink ? 'Copiar enlace' : 'Generar enlace'}</button></div>}
      </div>
      <footer className="invite-footer"><button className="invite-send" onClick={sendInvite}>{activeTab === 'Por Enlace' ? 'Compartir enlace' : 'Enviar'}</button><button className="invite-cancel" onClick={onClose}>Cancelar</button></footer>
    </aside>
  </>
}

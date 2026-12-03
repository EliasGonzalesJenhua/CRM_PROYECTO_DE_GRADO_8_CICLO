import { Fragment, useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  BriefcaseBusiness,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Filter,
  FolderKanban,
  Mail,
  MessageCircle,
  Network,
  Settings2,
  Trash2,
  Users,
  Wallet,
} from 'lucide-react'
import './SystemSettings.css'
import SystemSettingsSubsections from './SystemSettingsSubsections'

const countryCodes = `AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW`.split(' ')

const regions = new Intl.DisplayNames(['es'], { type: 'region' })
const allCountries = countryCodes
  .map((code) => ({ code, name: regions.of(code) ?? code }))
  .filter((country) => country.name !== country.code)
  .sort((a, b) => a.name.localeCompare(b.name, 'es'))

const basicSettingsChildren = ['Ajustes básicos', 'Configuración de fecha y hora', 'Etiquetas', 'Gestión de almacenamiento', 'Aplicación móvil']
const customizationChildren = ['Identidad de Marca', 'Plantillas de Mensajes', 'Dominio de correo electrónico']
const taskSettingsChildren = ['Ajustes básicos de tareas', 'Flujos de trabajo', 'Campos obligatorios']
const crmSettingsChildren = ['Ajustes básicos de CRM', 'Referencias', 'Pipelines', 'Campos obligatorios de CRM']
const financeSettingsChildren = ['Ajustes básicos de Finanzas', 'Artículos de contabilidad', 'Línea de negocio', 'Métodos de pago de facturas', 'Cuentas y organizaciones', 'Tipos de cambio', 'Formularios de impresión', 'Propuestas', 'Productos y servicios']
const emailSettingsChildren = ['Ajustes básicos de correo', 'Buzones de correo']
const knowledgeSettingsChildren = ['Ajustes básicos de conocimiento', 'Estados de los artículos', 'Automatizaciones de conocimiento']

const systemNav = [
  { name: 'Ajustes básicos', icon: Settings2, children: basicSettingsChildren },
  { name: 'Personalización', icon: BriefcaseBusiness, children: customizationChildren },
  { name: 'Para desarrolladores', icon: Network },
  { name: 'Campos personalizados', icon: Filter },
  { name: 'Tareas', icon: CheckSquare, children: taskSettingsChildren },
  { name: 'CRM', icon: Users, children: crmSettingsChildren },
  { name: 'Proyectos', icon: FolderKanban },
  { name: 'Finanzas', icon: Wallet, children: financeSettingsChildren },
  { name: 'Correo electrónico', icon: Mail, children: emailSettingsChildren },
  { name: 'Base de conocimientos', icon: BookOpen, children: knowledgeSettingsChildren },
  { name: 'Mensajero', icon: MessageCircle },
  { name: 'Portal del cliente', icon: Users },
  { name: 'Estructura organizativa', icon: Network },
  { name: 'Papelera', icon: Trash2 },
]

function CountryList({ title, countries, selected, onSelect }: { title: string; countries: typeof allCountries; selected: string; onSelect: (code: string) => void }) {
  return <label className="country-list-field"><span>{title}</span><select size={9} value={selected} onChange={(event) => onSelect(event.target.value)}>{countries.map((country) => <option key={country.code} value={country.code}>{country.name}</option>)}</select></label>
}

export default function SystemSettings({ onNotify }: { onNotify: (message: string) => void }) {
  const [section, setSection] = useState('Ajustes básicos')
  const [companyUrl, setCompanyUrl] = useState('gonzalesjenhua')
  const [companyName, setCompanyName] = useState('TGH Technology Solution')
  const [country, setCountry] = useState('US')
  const [phoneFormat, setPhoneFormat] = useState(true)
  const [callToRespond, setCallToRespond] = useState(false)
  const [available, setAvailable] = useState(allCountries.map((item) => item.code))
  const [shown, setShown] = useState(allCountries.map((item) => item.code))
  const [favorites, setFavorites] = useState(['US'])
  const [availableSelected, setAvailableSelected] = useState('AF')
  const [shownSelected, setShownSelected] = useState('AF')
  const [favoriteSelected, setFavoriteSelected] = useState('US')
  const [currency, setCurrency] = useState('PEN')
  const [currencyRight, setCurrencyRight] = useState(false)
  const [ipWhitelist, setIpWhitelist] = useState(false)
  const [mobileWhitelist, setMobileWhitelist] = useState(false)
  const [inviteColleagues, setInviteColleagues] = useState(true)
  const [expandedGroups, setExpandedGroups] = useState<string[]>([basicSettingsChildren[0], 'Tareas', 'CRM', 'Base de conocimientos'])

  const availableCountries = useMemo(() => allCountries.filter((item) => available.includes(item.code)), [available])
  const shownCountries = useMemo(() => shown.map((code) => allCountries.find((item) => item.code === code)).filter((item): item is (typeof allCountries)[number] => Boolean(item)), [shown])
  const favoriteCountries = useMemo(() => favorites.map((code) => allCountries.find((item) => item.code === code)).filter((item): item is (typeof allCountries)[number] => Boolean(item)), [favorites])

  const moveAvailableToShown = () => {
    if (!availableSelected || shown.includes(availableSelected)) return
    setShown((items) => [...items, availableSelected])
  }
  const moveShownToAvailable = () => {
    if (!shownSelected) return
    setShown((items) => items.filter((code) => code !== shownSelected))
    if (!available.includes(shownSelected)) setAvailable((items) => [...items, shownSelected])
  }
  const addFavorite = () => {
    if (shownSelected && !favorites.includes(shownSelected)) setFavorites((items) => [...items, shownSelected])
  }
  const removeFavorite = () => setFavorites((items) => items.filter((code) => code !== favoriteSelected))
  const moveFavorite = (direction: -1 | 1) => {
    const index = favorites.indexOf(favoriteSelected)
    const next = index + direction
    if (index < 0 || next < 0 || next >= favorites.length) return
    setFavorites((items) => {
      const copy = [...items]
      ;[copy[index], copy[next]] = [copy[next], copy[index]]
      return copy
    })
  }

  return <div className="system-settings-layout">
    <aside className="system-settings-sidebar"><nav>{systemNav.map(({ name, icon: Icon, children }, index) => { const expandable = Boolean(children?.length); const expanded = expandedGroups.includes(name); const groupActive = section === name || Boolean(children?.includes(section)); return <Fragment key={name}>{[4, 13].includes(index) && <div className="system-nav-divider" />}<button className={groupActive ? 'system-nav-active' : ''} aria-expanded={expandable ? expanded : undefined} onClick={() => { if (!children) { setSection(name); return } setExpandedGroups((current) => expanded ? current.filter((item) => item !== name) : [...current, name]); if (!expanded) setSection(children[0]) }}><Icon size={17} /><span>{name}</span>{expandable && (expanded ? <ChevronDown className="nav-expand-chevron" size={14} /> : <ChevronRight className="nav-expand-chevron" size={14} />)}</button>{expanded && children?.map((child) => <button className={`system-subnav-item ${section === child ? 'system-subnav-active' : ''}`} key={child} onClick={() => { setSection(child); setExpandedGroups((current) => current.includes(name) ? current : [...current, name]) }}>{child === 'Ajustes básicos de correo' ? 'Ajustes básicos' : child.replace(' de tareas', '').replace(' de CRM', '')}</button>)}</Fragment> })}</nav></aside>
    <main className="system-settings-content">
      {section === 'Proyectos' || section === 'Mensajero' || section === 'Portal del cliente' || section === 'Estructura organizativa' || section === 'Papelera' ? <SystemSettingsSubsections section={section} onNotify={onNotify} /> : emailSettingsChildren.includes(section) || knowledgeSettingsChildren.includes(section) ? <SystemSettingsSubsections section={section} onNotify={onNotify} /> : section === 'Finanzas' || financeSettingsChildren.includes(section) ? <SystemSettingsSubsections section={section === 'Finanzas' ? financeSettingsChildren[0] : section} onNotify={onNotify} /> : section === 'Tareas' || taskSettingsChildren.includes(section) || crmSettingsChildren.includes(section) ? <SystemSettingsSubsections section={section === 'Tareas' ? taskSettingsChildren[0] : section === 'CRM' ? crmSettingsChildren[0] : section} onNotify={onNotify} /> : section === 'Ajustes básicos' ? <>
        <section className="system-setting-row workspace-url-row"><label><span>La dirección de su cuenta</span><small>La dirección personal de tu cuenta de CRM, por ejemplo: <b>mycompany.crm.com.</b></small><div className="account-url"><span>https://</span><input value={companyUrl} onChange={(event) => setCompanyUrl(event.target.value)} /><span>.crm.com</span></div></label></section>
        <section className="system-setting-row"><label className="system-field"><span>El nombre de su empresa</span><input value={companyName} onChange={(event) => setCompanyName(event.target.value)} /></label></section>
        <section className="system-setting-row"><label className="system-field wide-field"><span>Idioma predeterminado</span><small>Esta configuración se aplica a toda la interfaz del portal. Cada usuario puede elegir su idioma preferido en la configuración de Mi Perfil. Después de cambiar el idioma del portal, asegúrate de que el idioma correcto esté seleccionado en Mi Perfil para que todo se muestre correctamente.</small><select defaultValue="Español"><option>Español</option><option>English</option><option>Português</option></select></label></section>
        <section className="system-setting-row"><div className="system-field wide-field"><span>La sección Llamada a responder en el panel de notificaciones</span><small>La barra de notificaciones mostrará las secciones “esperando una respuesta” y “requiere mi respuesta” para los comentarios con el tipo “Solicitar una respuesta en un comentario”, lo que le permite centrar la atención de los usuarios en el hecho de que usted (o de usted) necesita la respuesta de alguien sobre un tema determinado. Esta función le permite no perder comentarios importantes cuando hay muchas notificaciones.</small><label className="system-check"><input type="checkbox" checked={callToRespond} onChange={(event) => setCallToRespond(event.target.checked)} /> “Llamada para responder” en la barra de notificaciones</label><label className="system-field date-field"><span>Mostrar a partir de la fecha</span><input type="date" disabled={!callToRespond} placeholder="Especificar fecha" /></label></div></section>
        <section className="system-setting-row"><div className="system-field wide-field"><span>Configuración de país</span><small>Seleccione el país donde se encuentra su empresa</small><label className="system-field country-select"><span>País</span><select value={country} onChange={(event) => setCountry(event.target.value)}>{allCountries.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}</select></label></div></section>
        <section className="system-setting-row"><div className="system-field wide-field"><span>Formato Internacional de Números de Teléfono</span><small>Activa el formato automático de los números de teléfono según la estructura correcta de cada país.</small><div className="country-format-toggle"><label className="system-check"><input type="checkbox" checked={phoneFormat} onChange={(event) => setPhoneFormat(event.target.checked)} /> Activar formato internacional</label></div><div className="country-picker-row"><CountryList title="Países disponibles" countries={availableCountries} selected={availableSelected} onSelect={setAvailableSelected} /><div className="country-arrows"><button aria-label="Añadir país mostrado" onClick={moveAvailableToShown}><ArrowRight size={17} /></button><button aria-label="Devolver país a disponibles" onClick={moveShownToAvailable}><ArrowLeft size={17} /></button></div><CountryList title="Países mostrados" countries={shownCountries} selected={shownSelected} onSelect={setShownSelected} /><div className="country-arrows shown-arrows"><button aria-label="Añadir país favorito" onClick={addFavorite}><ArrowRight size={17} /></button><button aria-label="Quitar país mostrado" onClick={moveShownToAvailable}><ArrowLeft size={17} /></button></div><CountryList title="Países favoritos" countries={favoriteCountries} selected={favoriteSelected} onSelect={setFavoriteSelected} /><div className="country-arrows favorite-arrows"><button aria-label="Mover favorito hacia arriba" onClick={() => moveFavorite(-1)}><ArrowUp size={17} /></button><button aria-label="Mover favorito hacia abajo" onClick={() => moveFavorite(1)}><ArrowDown size={17} /></button><button aria-label="Añadir país favorito" onClick={addFavorite}><ArrowRight size={17} /></button><button aria-label="Quitar país favorito" onClick={removeFavorite}><ArrowLeft size={17} /></button></div></div></div></section>
        <section className="system-setting-row"><div className="system-field wide-field"><span>Ajustes de moneda</span><small>Establezca la moneda base y el formato de visualización.</small><div className="currency-settings"><label className="system-field"><span>Moneda</span><select value={currency} onChange={(event) => setCurrency(event.target.value)}>{[['PEN','Sol peruano (PEN)'],['USD','Dólar estadounidense (USD)'],['EUR','Euro (EUR)'],['MXN','Peso mexicano (MXN)'],['COP','Peso colombiano (COP)'],['CLP','Peso chileno (CLP)'],['ARS','Peso argentino (ARS)'],['BRL','Real brasileño (BRL)']].map(([code,name]) => <option key={code} value={code}>{name}</option>)}</select></label><label className="system-field"><span>Formato de salida</span><select defaultValue="1,234.56"><option>1,234.56</option><option>1.234,56</option><option>1 234,56</option></select></label></div><label className="system-check"><input type="checkbox" checked={currencyRight} onChange={(event) => setCurrencyRight(event.target.checked)} /> Símbolo de moneda a la derecha</label></div></section>
        <section className="system-setting-row"><div className="system-field wide-field"><span>Direcciones IP de la lista blanca</span><small>Lista de direcciones IP desde las que se permitirá el acceso al sistema (incluso por máscara de subred), por ejemplo, 192.168.78.1/20, 178.33.22.11</small><label className="system-check"><input type="checkbox" checked={ipWhitelist} onChange={(event) => setIpWhitelist(event.target.checked)} /> Usar lista blanca de IP</label><label className="system-check"><input type="checkbox" checked={mobileWhitelist} onChange={(event) => setMobileWhitelist(event.target.checked)} /> Usar una lista blanca de direcciones IP en la aplicación móvil</label><textarea disabled={!ipWhitelist && !mobileWhitelist} /></div></section>
        <section className="system-setting-row"><div className="system-field wide-field"><span>Invitar a colegas</span><small>Los empleados podrán invitar colegas por correo electrónico y usted recibirá una notificación por cada invitación</small><label className="system-check"><input type="checkbox" checked={inviteColleagues} onChange={(event) => setInviteColleagues(event.target.checked)} /> Los empleados pueden invitar a otros</label><div className="seats-info">1 de 1 puestos en uso</div></div></section>
        <section className="system-setting-row"><label className="system-field"><span>Chat de soporte técnico</span><small>Controla la disponibilidad del chat de soporte a nivel de toda la cuenta. Si está deshabilitado, los usuarios no podrán escribir al soporte de CRM excepto por correo electrónico.</small><select defaultValue="Activado"><option>Activado</option><option>Desactivado</option></select></label></section>
        <section className="system-setting-row delete-account-row"><div><span>Eliminar una cuenta</span><small>La desactivación de su cuenta provocará que toda la información asociada se bloquee y elimine sin posibilidad de recuperación. La eliminación de cuenta sólo está disponible para los administradores de cuentas.</small><button onClick={() => onNotify('Contacta con el administrador para eliminar la cuenta')}>Eliminar cuenta</button></div></section>
        <button className="system-save" onClick={() => onNotify('Ajustes básicos guardados')}>Guardar</button>
      </> : basicSettingsChildren.includes(section) || customizationChildren.includes(section) || section === 'Para desarrolladores' || section === 'Campos personalizados' ? <SystemSettingsSubsections section={section} onNotify={onNotify} /> : <section className="system-coming-soon"><span className="system-coming-icon"><Settings2 size={23} /></span><h2>{section}</h2><p>Configuración de {section.toLocaleLowerCase('es-PE')}. Puedes enviarme esta pantalla para integrar sus opciones.</p><button onClick={() => setSection('Ajustes básicos')}><ArrowLeft size={14} /> Volver a ajustes básicos</button></section>}
    </main>
  </div>
}

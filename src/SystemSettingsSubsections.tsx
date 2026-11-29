import { useEffect, useRef, useState } from 'react'
import {
  Check,
  Camera,
  Banknote,
  Building2,
  BriefcaseBusiness,
  Copy,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  Grip,
  ContactRound,
  FileText,
  List,
  Package,
  Users,
  Network,
  CarFront,
  LifeBuoy,
  Eye,
  EyeOff,
  Pin,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  X,
} from 'lucide-react'
import './SystemSettingsSubsections.css'

type SubsectionProps = { section: string; onNotify: (message: string) => void }

function useSavedState<T>(key: string, initialValue: T): [T, (value: T | ((current: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) as T : initialValue
    } catch {
      return initialValue
    }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* Storage can be unavailable in private browsing. */ }
  }, [key, value])
  return [value, setValue]
}

const holidaySeed = [
  ['New Year’s Day', 'Public holiday', '01.01.2026'], ['Martin Luther King Jr. Day', 'Public holiday', '01.19.2026'], ['Valentine’s Day', 'Observance', '02.14.2026'], ['Presidents’ Day', 'Public holiday', '02.16.2026'], ['Daylight Saving Time starts', 'Observance', '03.08.2026'], ['St. Patrick’s Day', 'Observance', '03.17.2026'], ['Easter Sunday', 'Observance', '04.05.2026'], ['Easter Monday', 'Observance', '04.06.2026'], ['Tax Day', 'Observance', '04.15.2026'], ['Cinco de Mayo', 'Observance', '05.05.2026'], ['Mother’s Day', 'Observance', '05.10.2026'], ['Memorial Day', 'Public holiday', '05.25.2026'], ['Flag Day', 'Observance', '06.14.2026'], ['Father’s Day', 'Observance', '06.21.2026'], ['Juneteenth', 'Public holiday', '06.19.2026'], ['Labor Day', 'Public holiday', '09.07.2026'], ['Halloween', 'Observance', '10.31.2026'], ['Daylight Saving Time ends', 'Observance', '11.01.2026'], ['Election Day', 'Observance', '11.03.2026'], ['Thanksgiving Day', 'Public holiday', '11.26.2026'], ['Christmas Eve', 'Observance', '12.24.2026'], ['Christmas Day', 'Public holiday', '12.25.2026'], ['New Year’s Eve', 'Observance', '12.31.2026'], ['Columbus Day', 'Public holiday', '10.12.2026'], ['Veterans Day', 'Public holiday', '11.11.2026'], ['Black Friday', 'Observance', '11.27.2026'], ['Independence Day (substitute)', 'Public holiday', '07.03.2026'],
]

function DateTimeSettings({ onNotify }: SubsectionProps) {
  const [tab, setTab] = useState('Fecha y hora')
  const [workdays, setWorkdays] = useState(['Lun', 'Mar', 'Mié', 'Jue', 'Vie'])
  const [holidays, setHolidays] = useState(holidaySeed)
  const [drawer, setDrawer] = useState(false)
  const [holidayName, setHolidayName] = useState('')

  const addHoliday = () => {
    if (!holidayName.trim()) return
    setHolidays((current) => [...current, [holidayName.trim(), 'Día festivo', new Intl.DateTimeFormat('es-PE').format(new Date())]])
    setHolidayName('')
    setDrawer(false)
    onNotify('Día festivo agregado')
  }

  return <div className="system-subpage">
    <nav className="subpage-tabs">{['Fecha y hora', 'Fiestas personalizadas', 'Días festivos'].map((item) => <button className={tab === item ? 'subpage-tab-active' : ''} key={item} onClick={() => setTab(item)}>{item}</button>)}</nav>
    {tab === 'Fecha y hora' && <div className="datetime-settings">
      <section className="datetime-section"><label className="system-field"><span>Zona horaria predeterminada</span><small>Los usuarios pueden establecer su propia zona horaria en la configuración de su perfil.</small><select defaultValue="(UTC -05:00) Lima - 12:00">{['(UTC -05:00) Lima - 12:00', '(UTC -08:00) Los Ángeles', '(UTC -06:00) Ciudad de México', '(UTC +00:00) Londres', '(UTC +01:00) Madrid'].map((item) => <option key={item}>{item}</option>)}</select></label></section>
      <section className="datetime-section"><h3>Formato de salida de fecha y hora</h3><p>Establezca el formato de visualización de fecha y hora que sea conveniente para usted.</p><div className="date-format-grid"><label className="system-field"><span>Día de inicio de la semana</span><select defaultValue="Lunes">{['Lunes', 'Domingo', 'Sábado'].map((item) => <option key={item}>{item}</option>)}</select></label><label className="system-field"><span>Formato de salida de fecha</span><select defaultValue="MM.DD.YYYY"><option>MM.DD.YYYY</option><option>DD.MM.YYYY</option><option>YYYY-MM-DD</option></select></label><fieldset className="time-format"><legend>Formato de salida de tiempo</legend><label><input type="radio" name="time-format" value="24" /> 24</label><label><input type="radio" name="time-format" value="12" defaultChecked /> 12</label></fieldset></div></section>
      <section className="datetime-section"><h3>Horario de trabajo</h3><p>Establezca el horario laboral de los empleados de la empresa</p><div className="work-hours"><div><span className="subsection-label">Días laborables</span><div className="weekday-buttons">{['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day) => <button className={workdays.includes(day) ? 'weekday-active' : ''} key={day} onClick={() => setWorkdays((current) => current.includes(day) ? current.filter((item) => item !== day) : [...current, day])}>{day}</button>)}</div></div><label className="system-field"><span>Horas de trabajo</span><div className="hours-inputs"><input type="time" defaultValue="10:00" /><span>a</span><input type="time" defaultValue="18:00" /></div></label></div><button className="system-save" onClick={() => onNotify('Horario actualizado')}>Guardar</button></section>
    </div>}
    {tab === 'Fiestas personalizadas' && <div className="custom-holidays"><button className="system-save" onClick={() => setDrawer(true)}>Añadir</button>{holidays.length > holidaySeed.length && <div className="holiday-mini-list">{holidays.slice(holidaySeed.length).map((holiday) => <p key={holiday[0]}>{holiday[0]} <span>{holiday[2]}</span></p>)}</div>}<div className="custom-holiday-empty"><h2>Fiestas personalizadas</h2><p>Aquí puedes crear días festivos personalizados. Se mostrarán en el gráfico de permisos.</p></div></div>}
    {tab === 'Días festivos' && <div className="holidays-view"><p>Aquí puedes configurar los días festivos, que aparecerán en tu gráfico de Gestión de ausencias y se tendrán en cuenta al crear una ausencia. Los días festivos también se muestran en otros módulos y se destacan en rojo al crear una nueva tarea, proyecto, oportunidad de venta y más.</p><button className="holiday-filter" aria-label="Filtrar días festivos" onClick={() => onNotify('Filtros de días festivos')}><Filter size={17} /></button><div className="settings-table-wrap"><table className="settings-table"><thead><tr><th>Nombre</th><th>Descripción</th><th>Fecha de inicio</th><th>Fecha límite</th></tr></thead><tbody>{holidays.map((holiday) => <tr key={holiday[0]}><td>{holiday[0]}</td><td>{holiday[1]}</td><td>{holiday[2]}</td><td>{holiday[2]}</td></tr>)}</tbody></table></div></div>}
    {drawer && <><button className="subpage-scrim" aria-label="Cerrar" onClick={() => setDrawer(false)} /><aside className="subpage-drawer"><header><button onClick={() => setDrawer(false)} aria-label="Cerrar"><X size={17} /></button><h2>Añadir día festivo</h2></header><label className="system-field"><span>Nombre</span><input value={holidayName} onChange={(event) => setHolidayName(event.target.value)} /></label><label className="system-field"><span>Fecha</span><input type="date" /></label><footer><button className="system-save" disabled={!holidayName.trim()} onClick={addHoliday}>Guardar</button><button onClick={() => setDrawer(false)}>Cancelar</button></footer></aside></>}
  </div>
}

type Tag = { name: string; count: number; color: string }
const initialTags: Tag[] = [
  { name: 'comercial', count: 31, color: '#4658eb' }, { name: 'diseño de interiores', count: 29, color: '#9aaec1' }, { name: 'residencial', count: 15, color: '#75ad42' }, { name: 'urgente', count: 3, color: '#fa5d5c' }, { name: 'calificado', count: 3, color: '#45ad71' }, { name: 'en espera', count: 3, color: '#ffa812' }, { name: 'título', count: 3, color: '#eb5187' }, { name: 'reforma', count: 3, color: '#ff7254' }, { name: 'VIP', count: 2, color: '#a34ec0' }, { name: 'frío', count: 1, color: '#12abd7' },
]
const tagColors = ['#55555b', '#f43d3d', '#ff5527', '#ff8215', '#ffb000', '#7cb341', '#229657', '#00a894', '#079fd0', '#3765ef', '#7950d9', '#a044b6', '#9aa9b8', '#16acd5', '#e9367d', '#f02c45', '#8caed0']

function TagsSettings({ onNotify }: SubsectionProps) {
  const [tags, setTags] = useState(initialTags)
  const [search, setSearch] = useState('')
  const [drawer, setDrawer] = useState<'create' | 'columns' | null>(null)
  const [tagName, setTagName] = useState('')
  const [tagColor, setTagColor] = useState(tagColors[0])
  const [listTab, setListTab] = useState('Columnas')
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const shownTags = tags.filter((tag) => tag.name.toLocaleLowerCase('es-PE').includes(search.toLocaleLowerCase('es-PE')))
  const createTag = () => {
    if (!tagName.trim()) return
    setTags((current) => [...current, { name: tagName.trim(), count: 0, color: tagColor }])
    setTagName('')
    setDrawer(null)
    onNotify('Etiqueta creada')
  }
  return <div className="system-subpage tags-settings"><div className="tags-toolbar"><label><input placeholder="Buscar" value={search} onChange={(event) => setSearch(event.target.value)} /><Search size={15} /></label><button aria-label="Filtrar etiquetas" onClick={() => onNotify('Filtros de etiquetas')}><Filter size={17} /></button><button className="tags-create-button" onClick={() => setDrawer('create')}>Crear una nueva etiqueta</button><button className="table-config-button" aria-label="Configurar lista" onClick={() => setDrawer('columns')}><Settings2 size={17} /></button></div><div className="settings-table-wrap"><table className="settings-table tags-table"><thead><tr><th><input type="checkbox" checked={selectedRows.length === tags.length} onChange={(event) => setSelectedRows(event.target.checked ? tags.map((tag) => tag.name) : [])} /></th><th>Etiqueta <ChevronDown size={12} /></th><th>Cantidad <ChevronDown size={12} /></th></tr></thead><tbody>{shownTags.map((tag) => <tr key={tag.name}><td><input type="checkbox" checked={selectedRows.includes(tag.name)} onChange={(event) => setSelectedRows((current) => event.target.checked ? [...current, tag.name] : current.filter((name) => name !== tag.name))} /></td><td><span className="tag-pill" style={{ color: tag.color, backgroundColor: `${tag.color}20` }}>{tag.name}</span></td><td>{tag.count}</td></tr>)}</tbody><tfoot><tr><td colSpan={3}>Mostrando desde 1 hasta {shownTags.length} - En total {tags.length} resultados</td></tr></tfoot></table></div>
    {drawer === 'create' && <><button className="subpage-scrim" aria-label="Cerrar" onClick={() => setDrawer(null)} /><aside className="subpage-drawer tag-create-drawer"><header><button onClick={() => setDrawer(null)} aria-label="Cerrar"><X size={17} /></button><h2>Crear una nueva etiqueta</h2></header><div className="tag-create-content"><div className="tag-create-row"><label className="system-field"><span>Color</span><div className="tag-color-picker"><button style={{ background: tagColor }} aria-label="Elegir color" onClick={() => setTagColor(tagColors[(tagColors.indexOf(tagColor) + 1) % tagColors.length])}><ChevronDown size={14} /></button><div className="tag-color-grid">{tagColors.map((color) => <button key={color} style={{ backgroundColor: color }} aria-label={`Color ${color}`} onClick={() => setTagColor(color)}>{tagColor === color && <Check size={15} />}</button>)}</div></div></label><label className="system-field"><span>Nombre de la etiqueta</span><input autoFocus value={tagName} onChange={(event) => setTagName(event.target.value)} /></label></div></div><footer><button className="system-save" disabled={!tagName.trim()} onClick={createTag}>Guardar</button><button onClick={() => setDrawer(null)}>Cancelar</button></footer></aside></>}
    {drawer === 'columns' && <><button className="subpage-scrim" aria-label="Cerrar" onClick={() => setDrawer(null)} /><aside className="subpage-drawer list-config-drawer"><header><button onClick={() => setDrawer(null)} aria-label="Cerrar"><X size={17} /></button><h2>Configurar una lista</h2></header><nav className="subpage-tabs">{['Columnas', 'Vista'].map((tab) => <button key={tab} className={listTab === tab ? 'subpage-tab-active' : ''} onClick={() => setListTab(tab)}>{tab}</button>)}</nav><div className="list-config-content">{listTab === 'Columnas' ? <><div className="list-config-links"><button onClick={() => onNotify('Todas las columnas seleccionadas')}>Seleccionar todo</button><button onClick={() => onNotify('Columnas desmarcadas')}>Desmarcar todo</button></div>{['Etiqueta', 'Cantidad'].map((column) => <label key={column} className="system-check"><input type="checkbox" defaultChecked />{column}</label>)}</> : <fieldset className="view-config"><legend>Vista de lista</legend><label><input type="radio" name="list-view" defaultChecked /> Vista clásica</label><label><input type="radio" name="list-view" /> Vista compacta</label></fieldset>}</div><footer><button onClick={() => setDrawer(null)}>Cancelar</button><button className="system-save" onClick={() => { setDrawer(null); onNotify('Vista de lista guardada') }}>Guardar</button></footer></aside></>}
  </div>
}

function StorageSettings({ onNotify }: SubsectionProps) {
  const [tab, setTab] = useState('Lista')
  const [search, setSearch] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [advancedMenuOpen, setAdvancedMenuOpen] = useState(false)
  const [advancedFilterOpen, setAdvancedFilterOpen] = useState(false)
  const [advancedField, setAdvancedField] = useState('Creado')
  const [autoScroll, setAutoScroll] = useState(false)
  const tableScrollRef = useRef<HTMLDivElement>(null)
  const fileName = 'crm_contact_656564804cd0a.csv'
  const showFile = tab === 'Lista' && fileName.includes(search)
  useEffect(() => {
    if (!autoScroll || !tableScrollRef.current) return
    const container = tableScrollRef.current
    let direction = 1
    const timer = window.setInterval(() => {
      const maxScroll = container.scrollWidth - container.clientWidth
      if (maxScroll <= 0) return
      if (container.scrollLeft >= maxScroll - 1) direction = -1
      if (container.scrollLeft <= 1) direction = 1
      container.scrollLeft += direction * 2
    }, 16)
    return () => window.clearInterval(timer)
  }, [autoScroll])
  return <div className="system-subpage storage-settings"><div className="storage-usage"><strong>0.00 B / 268 GB</strong><div /><small><i /> Archivos　<i /> Correo electrónico</small></div><nav className="storage-tabs"><button className={tab === 'Lista' ? 'subpage-tab-active' : ''} onClick={() => setTab('Lista')}>Lista</button><button className={tab === 'Para eliminar' ? 'subpage-tab-active' : ''} onClick={() => setTab('Para eliminar')}>Para eliminar</button></nav><div className="storage-toolbar"><label><input placeholder="Buscar" value={search} onChange={(event) => setSearch(event.target.value)} /><Search size={15} /></label><button className="storage-filter" aria-label="Filtrar" onClick={() => setFilterOpen(true)}><Filter size={16} /></button><div className="storage-add-wrap"><button className="storage-add" aria-label="Añadir filtro" aria-expanded={advancedMenuOpen} onClick={() => setAdvancedMenuOpen((open) => !open)}><Plus size={19} /></button>{advancedMenuOpen && <div className="storage-add-menu">{['Creado', 'Nº', 'Tipo de archivo', 'Autor', 'Cambió'].map((field) => <button key={field} onClick={() => { setAdvancedField(field); setAdvancedFilterOpen(true); setAdvancedMenuOpen(false) }}>{field}</button>)}<button className="storage-add-advanced" onClick={() => { setAdvancedField('Creado'); setAdvancedFilterOpen(true); setAdvancedMenuOpen(false) }}>+ Filtro Avanzado</button></div>}</div><button className="table-config-button" aria-label="Configurar columnas" onClick={() => onNotify('Configuración de columnas')}><Settings2 size={17} /></button></div>{advancedFilterOpen && <StorageAdvancedFilter initialField={advancedField} onApply={() => setAdvancedFilterOpen(false)} onClose={() => setAdvancedFilterOpen(false)} />}<div className="settings-table-wrap storage-table-scroll" ref={tableScrollRef}><button className={`storage-auto-scroll ${autoScroll ? 'is-running' : ''}`} aria-label={autoScroll ? 'Detener desplazamiento automático' : 'Iniciar desplazamiento automático'} title={autoScroll ? 'Detener desplazamiento' : 'Desplazar tabla automáticamente'} onClick={() => setAutoScroll((running) => !running)}><ChevronRight size={16} /></button><table className="settings-table storage-table"><thead><tr><th><input type="checkbox" /></th><th>Tamaño　⌄</th><th>Nombre</th><th>Conexión</th><th>Creado　⌄</th><th>Cambió　⌄</th><th>Nº　⌄</th><th>Tipo de archivo</th><th>Autor</th></tr></thead><tbody>{showFile && <tr><td><input type="checkbox" /></td><td>2.90 kB</td><td>{fileName}</td><td></td><td>12.04.2023 07:29 am</td><td>12.04.2023 07:29 am</td><td>2</td><td>text/csv</td><td><span className="storage-author"><b>1</b>1701669831@user.demo</span></td></tr>}{!showFile && <tr><td colSpan={9} className="empty-table-row">{tab === 'Para eliminar' ? 'No hay archivos para eliminar' : 'No se encontraron resultados'}</td></tr>}</tbody><tfoot><tr><td colSpan={9}>Mostrando desde {showFile ? '1 hasta 1 - En total 1' : '0 hasta 0 - En total 0'} resultados</td></tr></tfoot></table></div><button className="storage-summary-toggle" onClick={() => onNotify('Resumen por monto')}>Mostrar resumen: Monto</button>
    {filterOpen && <StorageFilterDialog onClose={() => setFilterOpen(false)} onNotify={onNotify} />}
  </div>
}

const filterFields = ['Creado', 'Cambió', 'Nº', 'Tipo de archivo', 'Autor']
const filterOperators = ['=', '≠', '<', '>', '✓', '×']
const dateOptions = ['Cualquier fecha', 'Fecha exacta', 'Ayer', 'Hoy', 'Mañana']

function StorageAdvancedFilter({ initialField, onApply, onClose }: { initialField: string; onApply: () => void; onClose: () => void }) {
  const [field, setField] = useState(initialField)
  const [operator, setOperator] = useState('=')
  const [dateMode, setDateMode] = useState('Fecha exacta')
  const [date, setDate] = useState('')
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [authorOpen, setAuthorOpen] = useState(false)
  const [month, setMonth] = useState(new Date(2026, 10, 1))
  const [extraFields, setExtraFields] = useState<string[]>([])
  const [hasGroup, setHasGroup] = useState(false)
  const calendarDays = (() => {
    const start = new Date(month.getFullYear(), month.getMonth(), 1)
    const offset = (start.getDay() + 6) % 7
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
    return [...Array(offset).fill(0), ...Array.from({ length: count }, (_, index) => index + 1)]
  })()
  const renderValue = (selectedField: string) => selectedField === 'Nº'
    ? <input className="advanced-value-input" aria-label="Valor numérico" type="number" placeholder="" />
    : selectedField === 'Autor'
      ? <div className="advanced-author-select"><input aria-label="Autor" placeholder="Autor" onFocus={() => setAuthorOpen(true)} onChange={() => setAuthorOpen(true)} />{authorOpen && <div className="advanced-suggestions"><small>Buscando...</small><button onClick={() => { setAuthorOpen(false); setDate('Eleyas') }}><b>E</b>Eleyas</button></div>}</div>
    : selectedField === 'Tipo de archivo'
        ? <select className="advanced-value-input" aria-label="Tipo de archivo"><option></option>{['text/csv', 'PDF', 'Imagen', 'Documento'].map((item) => <option key={item}>{item}</option>)}</select>
        : <div className="advanced-date-value"><input aria-label="Fecha" placeholder="" value={date} readOnly onClick={() => setCalendarOpen((open) => !open)} />{dateMode === 'Fecha exacta' && <button aria-label="Abrir calendario" onClick={() => setCalendarOpen((open) => !open)}><ChevronDown size={13} /></button>}{calendarOpen && <div className="advanced-calendar"><header><button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft size={14} /></button><strong>{month.toLocaleDateString('es', { month: 'long', year: 'numeric' })}</strong><button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight size={14} /></button></header><div className="calendar-weekdays">{['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do'].map((day) => <span key={day}>{day}</span>)}</div><div className="calendar-days">{calendarDays.map((day, dayIndex) => day ? <button key={`${day}-${dayIndex}`} onClick={() => { setDate(`${String(day).padStart(2, '0')}.${String(month.getMonth() + 1).padStart(2, '0')}.${month.getFullYear()}`); setCalendarOpen(false) }}>{day}</button> : <span key={`empty-${dayIndex}`} />)}</div><button className="calendar-clear" onClick={() => setDate('')}>Borrar</button></div>}</div>
  return <section className="storage-advanced-filter"><div className="advanced-filter-title"><strong>Filtro avanzado</strong><span title="Configura condiciones para filtrar los archivos">ⓘ</span></div><div className={`storage-advanced-row ${field === 'Creado' || field === 'Cambió' ? 'date-filter-row' : 'simple-filter-row'}`}><span>Dónde</span><select aria-label="Campo" value={field} onChange={(event) => setField(event.target.value)}>{filterFields.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Operador" value={operator} onChange={(event) => setOperator(event.target.value)}>{filterOperators.map((item) => <option key={item}>{item}</option>)}</select>{field === 'Creado' || field === 'Cambió' ? <><select aria-label="Período" value={dateMode} onChange={(event) => setDateMode(event.target.value)}>{['Fecha exacta', 'Ayer', 'Hoy', 'Mañana', 'Semana actual', 'La próxima semana', 'Semana anterior', 'Mes actual', 'Mes próximo', 'Trimestre actual', 'Trimestre anterior', 'Año corriente', 'Año anterior', 'Periodo de N días', 'Rango'].map((item) => <option key={item}>{item}</option>)}</select>{renderValue(field)}</> : renderValue(field)}<button className="advanced-remove" aria-label="Quitar filtro" onClick={onClose}><X size={14} /></button></div>{extraFields.map((extra, index) => <div className="storage-advanced-row extra-advanced-row" key={`${extra}-${index}`}><select aria-label="Lógica"><option>Y</option><option>O</option></select><select aria-label="Campo extra" value={extra} onChange={(event) => setExtraFields((current) => current.map((item, itemIndex) => itemIndex === index ? event.target.value : item))}>{filterFields.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Operador extra">{filterOperators.map((item) => <option key={item}>{item}</option>)}</select>{renderValue(extra)}<button className="advanced-remove" aria-label="Quitar condición" onClick={() => setExtraFields((current) => current.filter((_, itemIndex) => itemIndex !== index))}><X size={14} /></button></div>)}{hasGroup && <div className="advanced-new-group"><select aria-label="Lógica de grupo"><option>Y</option><option>O</option></select><div><span>Dónde</span><select aria-label="Campo del grupo">{filterFields.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Operador del grupo">{filterOperators.map((item) => <option key={item}>{item}</option>)}</select><input aria-label="Valor del grupo" /></div><button onClick={() => setHasGroup(false)}>Eliminar grupo</button></div>}<div className="advanced-filter-actions"><button onClick={() => setExtraFields((current) => [...current, 'Creado'])}>Añadir campo</button><button onClick={() => setHasGroup(true)}>Añadir grupo</button><button className="primary-button" onClick={onApply}>Aplicar</button></div></section>
}

function StorageFilterDialog({ onClose, onNotify }: { onClose: () => void; onNotify: (message: string) => void }) {
  const [basic, setBasic] = useState([{ id: 1, field: 'Creado', operator: '=', date: 'Cualquier fecha' }])
  const [groups, setGroups] = useState([[{ id: 2, field: 'Creado', operator: '=', date: 'Fecha exacta', value: '' }, { id: 3, field: 'Creado', operator: '=', date: 'Fecha exacta', value: '' }]])
  const [pinned, setPinned] = useState(false)
  const [saved, setSaved] = useState(false)
  const updateBasic = (id: number, key: 'field' | 'operator' | 'date', value: string) => setBasic((rows) => rows.map((row) => row.id === id ? { ...row, [key]: value } : row))
  const updateRule = (groupIndex: number, id: number, key: 'field' | 'operator' | 'date' | 'value', value: string) => setGroups((current) => current.map((group, index) => index === groupIndex ? group.map((row) => row.id === id ? { ...row, [key]: value } : row) : group))
  const addBasic = () => setBasic((rows) => [...rows, { id: Date.now(), field: 'Cambió', operator: '=', date: 'Cualquier fecha' }])
  const addRule = (groupIndex: number) => setGroups((current) => current.map((group, index) => index === groupIndex ? [...group, { id: Date.now(), field: 'Creado', operator: '=', date: 'Fecha exacta', value: '' }] : group))
  const removeBasic = (id: number) => setBasic((rows) => rows.filter((row) => row.id !== id))
  const removeRule = (groupIndex: number, id: number) => setGroups((current) => current.map((group, index) => index === groupIndex ? group.filter((row) => row.id !== id) : group).filter((group) => group.length))
  return <div className="filter-modal-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="storage-filter-modal" role="dialog" aria-modal="true" aria-label="Filtros"><header><h2>Filtros</h2><button onClick={onClose} aria-label="Cerrar"><X size={18} /></button></header><div className="filter-modal-content">
    {basic.map((row) => <div className="filter-row" key={row.id}><select aria-label="Campo" value={row.field} onChange={(event) => updateBasic(row.id, 'field', event.target.value)}>{filterFields.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Operador" value={row.operator} onChange={(event) => updateBasic(row.id, 'operator', event.target.value)}>{filterOperators.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Fecha" value={row.date} onChange={(event) => updateBasic(row.id, 'date', event.target.value)}>{dateOptions.map((item) => <option key={item}>{item}</option>)}</select><button className="filter-icon-button" aria-label="Quitar criterio" onClick={() => removeBasic(row.id)}><X size={15} /></button><button className={`filter-icon-button ${pinned ? 'is-pinned' : ''}`} aria-label="Fijar filtro" onClick={() => setPinned((value) => !value)}><Pin size={16} /></button></div>)}
    <button className="filter-add-link" onClick={addBasic}>Agregar campo</button><div className="filter-advanced-heading"><strong>Filtro avanzado</strong><span title="Combina condiciones para limitar los resultados">ⓘ</span></div>
    {groups.map((group, groupIndex) => <div className={`filter-group-line ${groupIndex > 0 ? 'filter-nested-group' : ''}`} key={groupIndex}>{groupIndex > 0 && <select className="filter-group-logic" aria-label="Lógica del grupo"><option>Y</option><option>O</option></select>}<div className="filter-group-box">{group.map((row, rowIndex) => <div className="advanced-filter-row" key={row.id}>{rowIndex === 0 ? <span>Dónde</span> : <select aria-label="Lógica de condición"><option>Y</option><option>O</option></select>}<select aria-label="Campo avanzado" value={row.field} onChange={(event) => updateRule(groupIndex, row.id, 'field', event.target.value)}>{filterFields.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Operador avanzado" value={row.operator} onChange={(event) => updateRule(groupIndex, row.id, 'operator', event.target.value)}>{filterOperators.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Tipo de fecha" value={row.date} onChange={(event) => updateRule(groupIndex, row.id, 'date', event.target.value)}>{dateOptions.map((item) => <option key={item}>{item}</option>)}</select><input aria-label="Valor" value={row.value} onChange={(event) => updateRule(groupIndex, row.id, 'value', event.target.value)} placeholder="" /><button className="filter-icon-button" aria-label="Quitar regla" onClick={() => removeRule(groupIndex, row.id)}><X size={14} /></button></div>)}{groupIndex > 0 && <div className="filter-group-actions"><button className="filter-add-link" onClick={() => addRule(groupIndex)}>Añadir campo</button><button className="filter-add-link" onClick={() => setGroups((current) => current.filter((_, index) => index !== groupIndex))}>Eliminar grupo</button></div>}</div></div>)}
    <div className="filter-bottom-actions"><button className="filter-add-link" onClick={() => addRule(0)}>Añadir campo</button><button className="filter-add-link" onClick={() => setGroups((current) => [...current, [{ id: Date.now(), field: 'Creado', operator: '=', date: 'Fecha exacta', value: '' }]])}>Añadir grupo</button></div>
  </div><footer className="filter-modal-footer"><label><input type="checkbox" checked={saved} onChange={(event) => setSaved(event.target.checked)} />Guardar</label><button className="primary-button" onClick={() => { onNotify(saved ? 'Filtro guardado' : 'Filtro aplicado'); onClose() }}>Buscar</button></footer></section></div>
}

const mobileModules = ['Contactos', 'Empresas', 'Proyectos', 'Grupos', 'Facturas', 'Propuestas', 'Dinero', 'Hechos', 'Equipo', 'Calendario', 'Listas', 'Base de conocimientos', 'Correo electrónico', 'Mi cuenta', 'Notas', 'Procesos de negocio', 'Mis tareas', 'Mensajero']
const mobileActions = ['Nueva tarea', 'Nueva oportunidad', 'Nueva cuenta', 'Nuevo proyecto', 'Nuevo pago', 'Nuevo evento']

function QrPreview() {
  const cells = Array.from({ length: 225 }, (_, i) => (i * 7 + Math.floor(i / 3) * 11) % 5 < 2)
  return <svg className="system-qr" viewBox="0 0 17 17" aria-label="Código QR para descargar la aplicación"><rect width="17" height="17" fill="#fff" />{cells.map((filled, i) => filled ? <rect key={i} x={(i % 15) + 1} y={Math.floor(i / 15) + 1} width="1" height="1" fill="#111" /> : null)}<path fill="#111" d="M1 1h5v5H1zm1 1v3h3V2zm9-1h5v5h-5zm1 1v3h3V2zM1 11h5v5H1zm1 1v3h3v-3z" /></svg>
}

function MobileAppSettings({ onNotify }: SubsectionProps) {
  const [modules, setModules] = useState(mobileModules)
  const [dragging, setDragging] = useState<string | null>(null)
  const moveModule = (target: string) => {
    if (!dragging || dragging === target) return
    setModules((current) => {
      const next = [...current]
      const from = next.indexOf(dragging)
      const to = next.indexOf(target)
      next.splice(to, 0, next.splice(from, 1)[0])
      return next
    })
    setDragging(null)
  }
  return <div className="system-subpage mobile-app-settings"><h2>Menú móvil por defecto</h2><p>Arrastre y suelte accesos directos a módulos y acciones en las posiciones deseadas</p><div className="mobile-settings-layout"><div className="mobile-preview"><div className="mobile-screen"><b>Descargar la<br />aplicación móvil</b><span>Para iOS y Android</span><QrPreview /></div><div className="mobile-tab-bar">{['Feed', 'Widgets', 'Tareas', 'Oportuni...', 'Módulos'].map((tab) => <span key={tab}>◈<small>{tab}</small></span>)}</div></div><div className="mobile-config"><label className="system-check"><input type="checkbox" defaultChecked /> Configuración general para todos los usuarios del portal</label><section><h3>Módulos</h3><div className="mobile-shortcuts">{modules.map((module) => <button key={module} draggable onDragStart={() => setDragging(module)} onDragOver={(event) => event.preventDefault()} onDrop={() => moveModule(module)} onDragEnd={() => setDragging(null)} className={dragging === module ? 'shortcut-dragging' : ''}><span><Grip size={17} /></span><small>{module}</small></button>)}</div></section><section><h3>Comportamiento</h3><div className="mobile-shortcuts action-shortcuts">{mobileActions.map((action) => <button key={action} onClick={() => onNotify(`${action}: acceso rápido`)}><span>◈</span><small>{action}</small></button>)}</div></section><div className="mobile-config-actions"><button className="system-reset" onClick={() => { setModules(mobileModules); onNotify('Menú móvil restablecido') }}>Reiniciar</button><button className="system-save" onClick={() => onNotify('Menú móvil guardado')}>Guardar</button></div></div></div></div>
}

function ImagePicker({ title, description, variant }: { title: string; description?: string; variant: string }) {
  const [image, setImage] = useState('')
  return <section className="brand-upload-section"><div className="brand-upload-copy"><span>{title}</span>{description && <small>{description}</small>}</div><div className={`brand-image-preview ${variant}`}>{image ? <img src={image} alt={title} /> : variant === 'brand-favicon' ? <span className="brand-favicon-mark"><Check size={33} /></span> : variant === 'brand-banner' ? null : <span className="flowlu-logo-preview"><b>✓</b> Flowlu</span>}</div><label className="brand-image-select">Seleccionar imagen<input type="file" accept={variant === 'brand-favicon' ? '.ico,image/x-icon' : 'image/png,image/jpeg'} onChange={(event) => { const file = event.target.files?.[0]; if (file) setImage(URL.createObjectURL(file)) }} /></label></section>
}

function CustomizationSettings({ section, onNotify }: SubsectionProps) {
  const [brandTab, setBrandTab] = useState('Principal')
  const [mailTab, setMailTab] = useState('Plantillas de facturas')
  const [search, setSearch] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [templateName, setTemplateName] = useState('')
  const [domain, setDomain] = useState('')
  const [authColor, setAuthColor] = useState('#9bce57')
  const [loginTextColor, setLoginTextColor] = useState('#ffffff')
  const [googleLogin, setGoogleLogin] = useState(true)
  const [appleLogin, setAppleLogin] = useState(true)
  const [emailLogo, setEmailLogo] = useState('')
  const [emailButtonColor, setEmailButtonColor] = useState('#3761E9')
  const [emailButtonText, setEmailButtonText] = useState('#FFFFFF')
  const [socialLinks, setSocialLinks] = useState([
    { id: 1, network: 'Comunidad', url: 'https://www.facebook.com/groups/marca' },
    { id: 2, network: 'Linkedin', url: 'https://linkedin.com/company/marca/' },
    { id: 3, network: 'Facebook', url: 'https://www.facebook.com/marcacom/' },
    { id: 4, network: 'Instagram', url: 'https://www.instagram.com/marcaapp/' },
    { id: 5, network: 'X', url: 'https://x.com/marcasoft/' },
    { id: 6, network: 'Youtube', url: 'https://www.youtube.com/channel/UCTm5IV44lxLYxYS8bK6LXg' },
  ])
  const [footerLinks, setFooterLinks] = useState([
    { id: 1, label: 'Condiciones de servicio', url: 'https://www.flowlu.com/es/terms-of-use/' },
    { id: 2, label: 'Centro de Ayuda', url: 'https://www.flowlu.com/es/help/' },
    { id: 3, label: 'Apoyo', url: 'mailto:support@marca.com' },
  ])
  const templateRows: Record<string, string[]> = {
    'Plantillas de facturas': ['Factura', 'Recordatorio de factura', 'Notificación de pago de facturas'],
    'Plantillas de propuestas': ['Propuesta'],
    'Plantillas de documentos': [],
  }
  if (section === 'Dominio de correo electrónico') return <div className="system-subpage mail-domain-upgrade"><h2>La función Tu propio dominio para notificaciones no está disponible en tu plan actual.</h2><p>Actualiza al plan Ultimate para acceder a esta y otras herramientas avanzadas.</p><button className="system-save" onClick={() => onNotify('Planes de suscripción')}>Actualizar ahora</button></div>
  if (section === 'Plantillas de Mensajes') {
    const rows = (templateRows[mailTab] ?? []).filter((name) => name.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
    return <div className="system-subpage message-templates"><nav className="subpage-tabs">{Object.keys(templateRows).map((tab) => <button key={tab} className={mailTab === tab ? 'subpage-tab-active' : ''} onClick={() => setMailTab(tab)}>{tab}</button>)}</nav><div className="template-toolbar"><label><input placeholder="Buscar" value={search} onChange={(event) => setSearch(event.target.value)} /><Search size={15} /></label><button className="storage-filter" aria-label="Filtrar plantillas" onClick={() => setFilterOpen((open) => !open)}><Filter size={16} /></button><button className="template-add" aria-label="Crear plantilla" onClick={() => setCreateOpen(true)}><Plus size={20} /></button>{filterOpen && <div className="template-filter-menu"><button onClick={() => { setSearch(''); setFilterOpen(false) }}>Todos los tipos</button><button onClick={() => { setSearch('Factura'); setFilterOpen(false) }}>Facturas</button></div>}<button className="template-expand" aria-label="Expandir lista" onClick={() => onNotify('Lista de plantillas expandida')}>⌃⌄</button><button className="template-settings" aria-label="Configurar columnas" onClick={() => onNotify('Configuración de columnas')}><Settings2 size={17} /></button></div><div className="settings-table-wrap"><table className="settings-table template-table"><thead><tr><th>Nombre</th><th>Tipo</th>{mailTab !== 'Plantillas de documentos' && <th>Organización</th>}</tr></thead><tbody>{rows.length ? rows.map((name) => <tr key={name} onClick={() => { setTemplateName(name); setCreateOpen(true) }}><td>{name}</td><td>{name}</td>{mailTab !== 'Plantillas de documentos' && <td>Empresa de Arquitectura y Construcción</td>}</tr>) : <tr><td colSpan={3} className="empty-table-row">No se encontraron resultados</td></tr>}</tbody><tfoot><tr><td colSpan={3}>Mostrando desde 1 hasta {rows.length} - En total {rows.length} resultados</td></tr></tfoot></table></div>{createOpen && <><button className="subpage-scrim" aria-label="Cerrar" onClick={() => setCreateOpen(false)} /><aside className="subpage-drawer template-create-drawer"><header><button onClick={() => setCreateOpen(false)} aria-label="Cerrar"><X size={17} /></button><h2>{templateName ? 'Editar plantilla' : 'Crear plantilla'}</h2></header><div className="template-create-content"><label className="system-field"><span>Nombre</span><input value={templateName} onChange={(event) => setTemplateName(event.target.value)} /></label><label className="system-field"><span>Tipo</span><select defaultValue={mailTab}><option>Plantillas de facturas</option><option>Plantillas de propuestas</option><option>Plantillas de documentos</option></select></label><label className="system-field"><span>Contenido</span><textarea rows={8} placeholder="Escribe el contenido de la plantilla" /></label></div><footer><button className="system-save" onClick={() => { setCreateOpen(false); onNotify('Plantilla guardada') }}>Guardar</button><button onClick={() => setCreateOpen(false)}>Cancelar</button></footer></aside></>}</div>
  }
  return <div className="system-subpage brand-settings"><nav className="subpage-tabs">{['Principal', 'Correos del Sistema'].map((tab) => <button key={tab} className={brandTab === tab ? 'subpage-tab-active' : ''} onClick={() => setBrandTab(tab)}>{tab}</button>)}</nav>{brandTab === 'Principal' ? <>
    <section className="brand-setting-section"><span className="brand-setting-title">Dominio personalizado</span><p>Configurar dominio personalizado para apuntar el dominio por defecto de tu cuenta Flowlu a un dominio personalizado. <a href="#domain-help" onClick={(event) => event.preventDefault()}>Leer más...</a><br />Dirección IP 138.197.51.210</p><div className="brand-plan-notice"><b>La función Dominio propio para el portal no está disponible en tu plan actual.</b><br />Actualiza al plan Ultimate para acceder a esta y otras herramientas avanzadas. <button onClick={() => onNotify('Planes de suscripción')}>Actualizar ahora</button></div><input className="brand-domain-input" placeholder="example.com, subdomain.example.com" value={domain} onChange={(event) => setDomain(event.target.value)} /></section>
    <ImagePicker title="Favicon" description="Tu favicon debe tener la extensión .ico." variant="brand-favicon" />
    <section className="brand-upload-group"><div className="brand-upload-copy"><span>Logotipo para cuenta</span><small>Su logotipo debe estar en formato PNG. Dimensiones máximas: 140 por 40 píxeles.</small></div><ImagePicker title="Logotipo para tema de luz" variant="brand-logo-light" /><ImagePicker title="Logotipo para tema oscuro" variant="brand-logo-dark" /></section>
    <ImagePicker title="Banner para la página de inicio de sesión" description="El archivo debe estar en formato PNG." variant="brand-banner" />
    <ImagePicker title="Logotipo para la página de inicio de sesión" description="Su logotipo debe estar en formato PNG. Dimensiones máximas: 140 por 40 píxeles." variant="brand-logo-login" />
    <section className="brand-setting-section"><label className="brand-color-field"><span>Color del botón de autorización</span><input value={authColor} onChange={(event) => setAuthColor(event.target.value)} /><input type="color" value={authColor} onChange={(event) => setAuthColor(event.target.value)} /></label><label className="brand-color-field"><span>Color del texto del botón de inicio de sesión</span><input value={loginTextColor} onChange={(event) => setLoginTextColor(event.target.value)} /><input type="color" value={loginTextColor} onChange={(event) => setLoginTextColor(event.target.value)} /></label></section>
    <section className="brand-setting-section"><span className="brand-setting-title">Autorización a través de Google</span><label className="system-check"><input type="checkbox" checked={googleLogin} onChange={(event) => setGoogleLogin(event.target.checked)} /> Mostrar el botón "Iniciar sesión con Google"</label></section><section className="brand-setting-section"><span className="brand-setting-title">Autorización a través de Apple</span><label className="system-check"><input type="checkbox" checked={appleLogin} onChange={(event) => setAppleLogin(event.target.checked)} /> Mostrar el botón "Iniciar sesión con Apple"</label></section><section className="brand-setting-section"><label className="system-field"><span>Ayuda y actualizaciones</span><small>Si se desactiva, todos los usuarios de la cuenta no podrán acceder a la sección Ayuda y soporte de la barra superior.</small><select defaultValue="En"><option>En</option><option>Desactivado</option></select></label></section>
  </> : <div className="system-email-settings">
    <section className="email-brand-section"><span className="email-section-title">Logotipo en el encabezado <span title="Logo que aparecerá en los correos del sistema">ⓘ</span></span><label className="email-logo-upload">{emailLogo ? <img src={emailLogo} alt="Logotipo del encabezado" /> : <><Camera size={22} /><span>Adjuntar archivos</span></>}<input type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) setEmailLogo(URL.createObjectURL(file)) }} /></label></section>
    <section className="email-brand-section"><div className="email-colors"><ColorSetting label="Color del botón" color={emailButtonColor} onChange={setEmailButtonColor} /><ColorSetting label="Color del texto del botón" color={emailButtonText} onChange={setEmailButtonText} /></div></section>
    <section className="email-brand-section"><span className="email-section-title">Enlaces a redes sociales en el pie de página</span><div className="email-link-list">{socialLinks.map((link) => <div className="email-link-row" key={link.id}><label className="email-social-select"><b>{link.network === 'Linkedin' ? 'in' : link.network === 'Instagram' ? '◎' : link.network === 'Youtube' ? '▶' : link.network === 'X' ? '𝕏' : link.network === 'Facebook' ? 'f' : '●'}</b><select aria-label="Red social" value={link.network} onChange={(event) => setSocialLinks((current) => current.map((item) => item.id === link.id ? { ...item, network: event.target.value } : item))}>{['Comunidad', 'Linkedin', 'Facebook', 'Instagram', 'X', 'Youtube'].map((network) => <option key={network}>{network}</option>)}</select></label><input aria-label={`URL de ${link.network}`} value={link.url} onChange={(event) => setSocialLinks((current) => current.map((item) => item.id === link.id ? { ...item, url: event.target.value } : item))} /><button className="email-remove-link" aria-label={`Quitar ${link.network}`} onClick={() => setSocialLinks((current) => current.filter((item) => item.id !== link.id))}><X size={17} /></button></div>)}</div><button className="email-add-link" onClick={() => setSocialLinks((current) => [...current, { id: Date.now(), network: 'Facebook', url: '' }])}>Añadir</button></section>
    <section className="email-brand-section"><span className="email-section-title">Enlaces en el pie de página</span><div className="email-link-list footer-link-list">{footerLinks.map((link) => <div className="email-link-row" key={link.id}><input aria-label="Nombre del enlace" value={link.label} onChange={(event) => setFooterLinks((current) => current.map((item) => item.id === link.id ? { ...item, label: event.target.value } : item))} /><input aria-label={`URL de ${link.label}`} value={link.url} onChange={(event) => setFooterLinks((current) => current.map((item) => item.id === link.id ? { ...item, url: event.target.value } : item))} /><button className="email-remove-link" aria-label={`Quitar ${link.label}`} onClick={() => setFooterLinks((current) => current.filter((item) => item.id !== link.id))}><X size={17} /></button></div>)}</div><button className="email-add-link" onClick={() => setFooterLinks((current) => [...current, { id: Date.now(), label: '', url: '' }])}>Añadir</button></section>
  </div>}<button className="system-save brand-save" onClick={() => onNotify('Personalización guardada')}>Guardar</button></div>
}

function ColorSetting({ label, color, onChange }: { label: string; color: string; onChange: (value: string) => void }) {
  const [opacity, setOpacity] = useState('100%')
  return <label className="email-color-setting"><span>{label}</span><div><input className="email-color-swatch" type="color" value={color} onChange={(event) => onChange(event.target.value)} /><input className="email-color-hex" value={color.toUpperCase()} onChange={(event) => onChange(event.target.value)} /><select value={opacity} onChange={(event) => setOpacity(event.target.value)} aria-label="Opacidad"><option>100%</option><option>75%</option><option>50%</option><option>25%</option></select></div></label>
}

const apiModules = ['Sistema', 'Componentes', 'Tareas', 'CRM', 'Proyectos', 'Grupos', 'Finanzas', 'Equipo', 'Calendario', 'Productos y servicios', 'Campos personalizados', 'Listas de registros', 'Base de conocimientos', 'Correo electrónico', 'Procesos de negocio', 'Estructura organizativa']
const webhookEventsByModule: Record<string, string[]> = {
  'Módulo del sistema': ['Comentarios'],
  Tareas: ['Seguidores', 'Registros de pagos para tareas con precio fijo', 'Listas', 'Colaboradores', 'Etapas de flujo de trabajo', 'Tareas', 'Relaciones de tarea', 'Vinculaciones de tareas y listas', 'Flujo de trabajo de tareas'],
  CRM: ['Cuentas', 'Seguidores de cuenta', 'Tipos de clientes', 'Correos electrónicos', 'Tratamientos', 'Áreas industriales de la empresa', 'Vincular oportunidades a las cuentas del CRM', 'Seguidores', 'Finanzas de la oportunidad (Flujo de caja)', 'Finanzas de la oportunidad (Pérdidas y ganancias)', 'Oportunidades', 'Productos', 'Número de teléfono de clientes', 'Pipelines', 'Relaciones', 'Fuentes de oportunidades', 'Etapa de la oportunidad', 'Motivos de pérdida', 'Relación transacción-oportunidades (Pérdidas y ganancias)', 'Relación transacción-oportunidades'],
  Proyectos: ['Proyecto', 'Portafolio de proyectos', 'Checklist de la etapa', 'Equipo del proyecto', 'Etapas del desarrollador del proyecto', 'Etapas del desarrollo del proyecto', 'Tableros de proyectos'],
  Grupos: ['Grupos'],
  Finanzas: ['Grupo de cuentas', 'Cuenta de la organización', 'Línea de negocio', 'Artículo de contabilidad', 'Obligaciones financieras', 'Transacciones', 'Contactos de la cuenta', 'Propuestas', 'Contacto para propuestas', 'Elementos de la propuesta', 'Modelo de propuesta', 'Facturas', 'Cuentas de bienes y servicios', 'Relación de la posición de la cuenta'],
  Archivos: ['Documento en la lista', 'Listas'],
  Equipo: ['Permisos de los empleados', 'Tipo de ausencia'],
  Calendario: ['Eventos', 'Calendario'],
  'Productos y servicios': ['Documento de almacén de mercancías', 'Cuentas por pagar a proveedores', 'Bienes', 'Precio', 'Lista de precios', 'Vínculo entre producto y lista de precios', 'Categorías', 'Almacenes', 'Documento de contabilidad de almacén', 'Unidades'],
  'Campos personalizados': ['Valores de campo', 'Campos', 'Conjunto de campos', 'Valores seleccionados de varias listas'],
  'Lista de registros': ['Contacto', 'Cuenta de bienes y servicios', 'Elemento', 'Lista'],
  'Base de conocimiento': ['Artículo', 'Acceso a la base de datos', '¿Es útil este artículo?', 'Jerarquía de artículos', 'Bases de conocimiento'],
  'Correo electrónico': ['Buzones de correo', 'Corresponsales', 'Participantes del mensaje', 'Correos electrónicos', 'Carpeta del buzón', 'Relaciones del mensaje'],
  'Portal del cliente': ['Configurar el acceso', 'Accesos de usuario', 'Roles de usuario'],
  Notas: ['Notas'],
  'Proceso de negocio': ['Instancias de procesos', 'Procesos', 'Etapas', 'Tareas'],
  'Estructura organizativa': ['Departamento'],
  Mensajero: ['Menciones', 'Participantes de chat', 'Charlas'],
}
const webhookActions = ['Creación', 'Cambiar', 'Eliminación']
const createWebhookSecret = () => Array.from({ length: 48 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
type SavedWebhook = { description: string; active: boolean; url: string; module: string; entity: string; action: string; secret: string; event?: string }
type OAuthApplication = { name: string; homepage: string; description: string; redirectUri: string }

function DeveloperSettings({ onNotify }: SubsectionProps) {
  const [tab, setTab] = useState('API')
  const [allowKeys, setAllowKeys] = useSavedState('flowlu-api-allow-user-keys', true)
  const [drawer, setDrawer] = useState(false)
  const [name, setName] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [keys, setKeys] = useSavedState<{ name: string; key: string; modules: string[]; created: string }[]>('flowlu-api-keys', [])
  const [webhookDraft, setWebhookDraft] = useSavedState<SavedWebhook>('flowlu-webhook-draft', { description: '', active: true, url: '', module: 'Módulo del sistema', entity: 'Comentarios', action: 'Creación', secret: createWebhookSecret() })
  const [showSecret, setShowSecret] = useState(false)
  const [webhookDrawer, setWebhookDrawer] = useState(false)
  const [webhooks, setWebhooks] = useSavedState<SavedWebhook[]>('flowlu-webhooks', [])
  const [oauthDrawer, setOauthDrawer] = useState(false)
  const [oauthApps, setOauthApps] = useSavedState<OAuthApplication[]>('flowlu-oauth-applications', [])
  const [oauthDraft, setOauthDraft] = useSavedState<OAuthApplication>('flowlu-oauth-draft', { name: '', homepage: '', description: '', redirectUri: '' })
  const toggleModule = (module: string) => setSelected((current) => current.includes(module) ? current.filter((item) => item !== module) : [...current, module])
  const createKey = () => {
    if (!name.trim()) return
    const apiKey = `flw_${Math.random().toString(36).slice(2, 14)}${Math.random().toString(36).slice(2, 8)}`
    setKeys((current) => [...current, { name: name.trim(), key: apiKey, modules: selected, created: '29.11.2026' }])
    setName('')
    setSelected([])
    setDrawer(false)
    onNotify('Clave API creada')
  }
    return <div className="system-subpage developer-settings"><nav className="subpage-tabs">{['API', 'Webhooks', 'OAuth2.0'].map((item) => <button key={item} className={tab === item ? 'subpage-tab-active' : ''} onClick={() => setTab(item)}>{item}</button>)}</nav>{tab === 'API' ? <><div className="developer-api-toolbar"><button className="system-save" onClick={() => setDrawer(true)}>Añadir</button><label className="system-check"><input type="checkbox" checked={allowKeys} onChange={(event) => setAllowKeys(event.target.checked)} />Permitir a los usuarios crear claves API</label></div><button className="developer-docs" onClick={() => onNotify('Documentación de la API')}>Documentación de la API <span>↗</span></button><div className="settings-table-wrap developer-table-wrap"><table className="settings-table developer-table"><thead><tr><th><input type="checkbox" /></th><th>Nombre　⌄</th><th>Clave API　⌄</th><th>Tipo　⌄</th><th>Último uso　⌄</th><th>¿Por quién fue creado?　⌄</th><th>Fecha de creación　⌄</th><th>Derechos　⌄</th></tr></thead><tbody>{keys.length ? keys.map((item) => <tr key={item.key}><td><input type="checkbox" /></td><td>{item.name}</td><td>{item.key}</td><td>API</td><td>—</td><td>Eleyas</td><td>{item.created}</td><td>{item.modules.join(', ') || 'Todos los módulos'}</td></tr>) : <tr><td colSpan={8} className="empty-table-row">No se encontraron resultados</td></tr>}</tbody></table><span className="developer-table-scrollbar" /></div></> : tab === 'Webhooks' ? <><div className="developer-api-toolbar"><button className="system-save" onClick={() => setWebhookDrawer(true)}>Añadir</button></div><button className="developer-docs" onClick={() => onNotify('Documentación de configuración')}>Documentación de configuración</button>{webhooks.length ? <div className="settings-table-wrap developer-table-wrap"><table className="settings-table webhook-table"><thead><tr><th>Descripción</th><th>Evento</th><th>Dirección de solicitud (URL)</th><th>Estado</th></tr></thead><tbody>{webhooks.map((item, index) => <tr key={`${item.url}-${index}`}><td>{item.description || 'Webhook'}</td><td>{item.module ? `${item.module} · ${item.entity} · ${item.action}` : item.event}</td><td>{item.url}</td><td>{item.active === false ? 'Inactivo' : 'Activo'}</td></tr>)}</tbody></table></div> : <p className="developer-empty">Sin webhooks</p>}</> : <><div className="developer-api-toolbar"><button className="system-save" onClick={() => setOauthDrawer(true)}>Añadir</button></div>{oauthApps.length ? <div className="settings-table-wrap developer-table-wrap"><table className="settings-table oauth-table"><thead><tr><th>Nombre</th><th>Dirección de la página de inicio</th><th>Redirigir URI para autorización</th></tr></thead><tbody>{oauthApps.map((app, index) => <tr key={`${app.name}-${index}`}><td>{app.name}</td><td>{app.homepage}</td><td>{app.redirectUri}</td></tr>)}</tbody></table></div> : <div className="oauth-empty-state">No hay aplicaciones registradas</div>}</>}
    {drawer && <><button className="subpage-scrim" aria-label="Cerrar" onClick={() => setDrawer(false)} /><aside className="subpage-drawer developer-drawer"><header><button onClick={() => setDrawer(false)} aria-label="Cerrar"><X size={17} /></button><h2>Creación</h2></header><div className="developer-drawer-content"><label className="system-field"><span>Nombre <b>*</b></span><input autoFocus value={name} onChange={(event) => setName(event.target.value)} /></label><span className="developer-modules-title">Marque los módulos a los que necesita acceder</span><div className="developer-module-list">{apiModules.map((module) => <label className="system-check" key={module}><input type="checkbox" checked={selected.includes(module)} onChange={() => toggleModule(module)} />{module}</label>)}</div></div><footer><button className="system-save" disabled={!name.trim()} onClick={createKey}>Guardar</button><button onClick={() => setDrawer(false)}>Cancelar</button></footer></aside></>}
    {webhookDrawer && <><button className="subpage-scrim" aria-label="Cerrar" onClick={() => setWebhookDrawer(false)} /><aside className="subpage-drawer developer-drawer webhook-drawer"><header><button onClick={() => setWebhookDrawer(false)} aria-label="Cerrar"><X size={17} /></button><h2>Nuevo webhook</h2></header>
      <div className="developer-drawer-content webhook-form-content">
        <div className="webhook-description-row"><label className="system-field"><span>Descripción</span><input autoFocus value={webhookDraft.description} onChange={(event) => setWebhookDraft((current) => ({ ...current, description: event.target.value }))} /></label><label className="system-check webhook-active"><input type="checkbox" checked={webhookDraft.active} onChange={(event) => setWebhookDraft((current) => ({ ...current, active: event.target.checked }))} />Activo</label></div>
        <label className="system-field webhook-url-field"><span>Dirección de solicitud (URL) <b>*</b></span><input type="url" value={webhookDraft.url} onChange={(event) => setWebhookDraft((current) => ({ ...current, url: event.target.value }))} /></label>
        <div className="system-field webhook-event-field"><span>Evento</span><div className="webhook-event-selects"><select aria-label="Módulo" value={webhookDraft.module} onChange={(event) => { const module = event.target.value; setWebhookDraft((current) => ({ ...current, module, entity: webhookEventsByModule[module][0] })) }}>{Object.keys(webhookEventsByModule).map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Elemento" value={webhookDraft.entity} onChange={(event) => setWebhookDraft((current) => ({ ...current, entity: event.target.value }))}>{webhookEventsByModule[webhookDraft.module].map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Acción" value={webhookDraft.action} onChange={(event) => setWebhookDraft((current) => ({ ...current, action: event.target.value }))}>{webhookActions.map((item) => <option key={item}>{item}</option>)}</select><span title="Selecciona qué cambios enviará el webhook">ⓘ</span></div></div>
        <div className="system-field webhook-secret-field"><span>Secreto de firma</span><div className="webhook-secret-row"><input type={showSecret ? 'text' : 'password'} value={webhookDraft.secret} readOnly /><button aria-label={showSecret ? 'Ocultar secreto' : 'Mostrar secreto'} onClick={() => setShowSecret((value) => !value)}>{showSecret ? <EyeOff size={17} /> : <Eye size={17} />}</button><button aria-label="Copiar secreto" onClick={() => { void navigator.clipboard?.writeText(webhookDraft.secret); onNotify('Secreto copiado') }}><Copy size={17} /></button><button aria-label="Regenerar secreto" onClick={() => setWebhookDraft((current) => ({ ...current, secret: createWebhookSecret() }))}><RefreshCw size={16} /></button></div><small>Las solicitudes se firman con HMAC-SHA256 en los encabezados X-Webhook-Signature y X-Webhook-Timestamp. Verifica la firma en el lado receptor con este secreto. Más información en la documentación de la API</small></div>
      </div><footer><button className="system-save" disabled={!webhookDraft.url.trim()} onClick={() => { setWebhooks((current) => [...current, webhookDraft]); setWebhookDrawer(false); setWebhookDraft({ description: '', active: true, url: '', module: 'Módulo del sistema', entity: 'Comentarios', action: 'Creación', secret: createWebhookSecret() }); setShowSecret(false); onNotify('Webhook guardado') }}>Guardar</button><button onClick={() => setWebhookDrawer(false)}>Cancelar</button></footer></aside></>}
    {oauthDrawer && <><button className="subpage-scrim" aria-label="Cerrar" onClick={() => setOauthDrawer(false)} /><aside className="subpage-drawer developer-drawer oauth-drawer"><header><button onClick={() => setOauthDrawer(false)} aria-label="Cerrar"><X size={17} /></button><h2>Crear aplicación</h2></header><div className="developer-drawer-content oauth-form-content"><div className="oauth-fields-row"><label className="system-field"><span>Nombre <b>*</b></span><input autoFocus value={oauthDraft.name} onChange={(event) => setOauthDraft((current) => ({ ...current, name: event.target.value }))} /></label><label className="system-field"><span>Dirección de la página de inicio <b>*</b></span><input type="url" placeholder="https://example.com" value={oauthDraft.homepage} onChange={(event) => setOauthDraft((current) => ({ ...current, homepage: event.target.value }))} /></label></div><label className="system-field oauth-description-field"><textarea rows={4} placeholder="Descripción detallada (opcional)" value={oauthDraft.description} onChange={(event) => setOauthDraft((current) => ({ ...current, description: event.target.value }))} /></label><label className="system-field oauth-redirect-field"><span>Redirigir URI para autorización <b>*</b></span><input type="url" placeholder="https://example.com/redirect/uri" value={oauthDraft.redirectUri} onChange={(event) => setOauthDraft((current) => ({ ...current, redirectUri: event.target.value }))} /></label></div><footer><button className="system-save" disabled={!oauthDraft.name.trim() || !oauthDraft.homepage.trim() || !oauthDraft.redirectUri.trim()} onClick={() => { setOauthApps((current) => [...current, oauthDraft]); setOauthDrawer(false); setOauthDraft({ name: '', homepage: '', description: '', redirectUri: '' }); onNotify('Aplicación OAuth2.0 guardada') }}>Guardar</button><button onClick={() => setOauthDrawer(false)}>Cancelar</button></footer></aside></>}
  </div>
}

const principalCustomFields = [
  ['Project', BriefcaseBusiness], ['Tasks', Check], ['Opportunities', Banknote], ['All Accounts', Users], ['Companies', Building2], ['Contacts', ContactRound], ['Money', Banknote], ['Invoice', FileText], ['Estimates', List], ['Products', Package], ['Organizational Structure', Network], ['Users', Settings2], ['Estimated Cash Flow', Banknote],
] as const

type WorkflowStage = { name: string; status: string; color: string; description: string }
type TaskWorkflow = { id: number; name: string; description: string; tasks: number; isDefault: boolean; stages: WorkflowStage[] }
const defaultTaskStages: WorkflowStage[] = [{ name: 'Pendiente', status: 'Pendiente', color: '#3862ef', description: '' }, { name: 'En curso', status: 'En curso', color: '#ffad00', description: '' }, { name: 'Terminado', status: 'Terminado', color: '#16c79a', description: '' }]

type CRMReference = { id: number; name: string; active: boolean; count: number }
type CRMPipeline = { id: number; name: string; type: string; active: boolean; description: string; stages: { name: string; color: string }[] }
const crmReferenceSeed: Record<string, CRMReference[]> = {
  Categorías: [{ id: 1, name: 'Cliente', active: true, count: 4 }, { id: 2, name: 'Competidor', active: true, count: 0 }, { id: 6, name: 'Socio', active: true, count: 3 }, { id: 7, name: 'Prensa', active: true, count: 0 }, { id: 8, name: 'Prospecto', active: true, count: 1 }, { id: 9, name: 'Otro', active: true, count: 0 }, { id: 10, name: 'Subcontratista', active: true, count: 0 }],
  Sectores: ['Agricultura', 'Vestimenta', 'Banca', 'Biotecnología', 'Químicos', 'Comunicaciones', 'Construcción', 'Consultoría', 'Educación', 'Electrónica', 'Energía', 'Ingeniería', 'Entretenimiento', 'Medio ambiente', 'Finanzas', 'Alimentos y bebidas', 'Gobierno', 'Salud', 'Hostelería', 'Seguros', 'Maquinaria', 'Manufactura', 'Medios', 'Sin fines de lucro', 'Otro', 'Recreación', 'Comercio minorista', 'Envíos', 'Tecnología', 'Telecomunicaciones', 'Transporte', 'Servicios públicos'].map((name, index) => ({ id: index + 1, name, active: true, count: index === 0 ? 2 : 0 })),
  'Motivos de pérdida': ['Perdido por competidor', 'Sin presupuesto / Se perdió el fondo', 'Sin decisión / Sin respuesta', 'Precio', 'Otro'].map((name, index) => ({ id: index + 1, name, active: true, count: 0 })),
  Orígenes: ['Publicidad', 'Evento con clientes', 'Referencia de empleado', 'Google Ads', 'Otro', 'Socio', 'Lista comprada', 'Feria comercial', 'Seminario web', 'Sitio web', 'Correo electrónico'].map((name, index) => ({ id: index + 1, name, active: true, count: [2, 8, 9, 10].includes(index) ? 1 : 0 })),
  Tratamientos: ['Mr.', 'Mrs.', 'Ms.', 'Mx.', 'Dr.', 'Prof.', 'Sri', 'Thiru', 'Pt', 'Shri', 'Smt', 'Su', 'Ku', 'Sir', 'Gentleman', 'Sire', 'Mistress', 'Madam', 'Dame', 'Lord', 'Lady', "Queen's Counsel", 'Excellency', 'Her Honour', 'His Honour', 'The Honourable', 'The Right Honourable', 'Sr.', 'Dhr.', 'Frau', 'Herr', 'Sra.', 'Mevr.'].map((name, index) => ({ id: index + 1, name, active: true, count: 0 })),
}
const pipelineColors = ['#28a9f4', '#aa48bf', '#ffbf00', '#f07816', '#70b33e', '#228f54', '#00aa9e', '#159fd1', '#3862ef', '#7951d7', '#a147b5', '#9ba5b2', '#e83e83', '#e72e4a', '#87a9cd']
const pipelineSeed: CRMPipeline[] = [{ id: 1, name: 'Embudo de ventas', type: 'Público', active: true, description: '', stages: [{ name: 'Nuevas solicitudes', color: pipelineColors[0] }, { name: 'Negociación', color: pipelineColors[1] }, { name: 'Tomar una decisión', color: pipelineColors[2] }, { name: 'Aprobación del acuerdo', color: pipelineColors[3] }] }]

function CRMCustomFieldsBlock({ entity }: { entity: string }) {
  const [fields, setFields] = useSavedState<Record<string, CustomField[]>>('flowlu-crm-custom-fields', {})
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [type, setType] = useState('Texto')
  const save = () => { if (!name.trim()) return; setFields((current) => { const list = current[entity] ?? []; const id = list.reduce((max, field) => Math.max(max, Number(field.id.replace(/\D/g, '')) || 0), 54) + 1; return { ...current, [entity]: [...list, { id: `cf_${id}`, name: name.trim(), type, required: false, visible: true, filterable: false }] } }); setOpen(false); setName('') }
  return <><h2>Campos personalizados</h2><button className="system-save" onClick={() => setOpen(true)}>Agregar campo</button><table className="settings-table"><thead><tr><th>ID</th><th>Nombre</th><th>Campo obligatorio</th><th><Check size={17} /></th><th><Eye size={17} /></th><th><Filter size={17} /></th></tr></thead><tbody>{(fields[entity] ?? []).map((field) => <tr key={field.id}><td>{field.id}</td><td>{field.name}</td><td>{field.type}</td><td><input type="checkbox" checked={field.required} onChange={(event) => setFields((current) => ({ ...current, [entity]: current[entity].map((item) => item.id === field.id ? { ...item, required: event.target.checked } : item) }))} /></td><td><input type="checkbox" checked={field.visible} onChange={(event) => setFields((current) => ({ ...current, [entity]: current[entity].map((item) => item.id === field.id ? { ...item, visible: event.target.checked } : item) }))} /></td><td><input type="checkbox" checked={field.filterable} onChange={(event) => setFields((current) => ({ ...current, [entity]: current[entity].map((item) => item.id === field.id ? { ...item, filterable: event.target.checked } : item) }))} /></td></tr>)}</tbody></table><p>Total: {(fields[entity] ?? []).length}</p>{open && <><button className="subpage-scrim" onClick={() => setOpen(false)} aria-label="Cerrar" /><aside className="subpage-drawer custom-field-create-drawer"><header><h2>Nuevo campo</h2><button onClick={() => setOpen(false)} aria-label="Cerrar"><X size={17} /></button></header><div className="custom-field-create-content"><label className="system-field"><span>Nombre</span><input autoFocus value={name} onChange={(event) => setName(event.target.value)} /></label><label className="system-field"><span>Tipo de campo</span><select value={type} onChange={(event) => setType(event.target.value)}>{customFieldTypes.map((option) => <option key={option}>{option}</option>)}</select></label></div><footer><button onClick={() => setOpen(false)}>Cancelar</button><button className="system-save" disabled={!name.trim()} onClick={save}>Guardar</button></footer></aside></>}</>
}

function CRMSettings({ section, onNotify }: SubsectionProps) {
  const [tab, setTab] = useState('Ajustes')
  const [referenceTab, setReferenceTab] = useState('Categorías')
  const [references, setReferences] = useSavedState('flowlu-crm-references', crmReferenceSeed)
  const [pipelines, setPipelines] = useSavedState<CRMPipeline[]>('flowlu-crm-pipelines', pipelineSeed)
  const [crmFlags, setCrmFlags] = useSavedState('flowlu-crm-settings', [true, true, true, true, false, false, false])
  const [crmRequiredFields, setCrmRequiredFields] = useSavedState<Record<string, string[]>>('flowlu-crm-required-fields', { Empresas: ['Responsable'], Contactos: ['Título'] })
  const [drawer, setDrawer] = useState(false)
  const [warning, setWarning] = useState(false)
  const [draftName, setDraftName] = useState('')
  const [draftDescription, setDraftDescription] = useState('')
  const [draftType, setDraftType] = useState('Público')
  const [draftActive, setDraftActive] = useState(true)
  const [draftStages, setDraftStages] = useState<CRMPipeline['stages']>(pipelineSeed[0].stages)
  const [settingsTab, setSettingsTab] = useState('Ajustes básicos de CRM')
  const [referenceName, setReferenceName] = useState('')
  const closeDraft = () => { if (draftName || draftDescription || draftStages.length !== pipelineSeed[0].stages.length || draftType !== 'Público') setWarning(true); else setDrawer(false) }
  const savePipeline = () => { if (!draftName.trim()) return; setPipelines((items) => [...items, { id: Date.now(), name: draftName.trim(), type: draftType, active: draftActive, description: draftDescription, stages: draftStages }]); setDrawer(false); setWarning(false); setDraftName(''); setDraftDescription(''); setDraftStages(pipelineSeed[0].stages); onNotify('Pipeline guardado') }
  const createReference = () => { if (!referenceName.trim()) return; setReferences((current) => ({ ...current, [referenceTab]: [...(current[referenceTab] ?? []), { id: Math.max(0, ...(current[referenceTab] ?? []).map((item) => item.id)) + 1, name: referenceName.trim(), active: true, count: 0 }] })); setReferenceName(''); onNotify('Referencia guardada') }
  useEffect(() => { const missing = Object.fromEntries(Object.entries(crmReferenceSeed).filter(([name]) => !(name in references))); if (Object.keys(missing).length) setReferences((current) => ({ ...missing, ...current })) }, [references, setReferences])
  if (section === 'Pipelines') return <div className="system-subpage crm-pipelines"><button className="system-save" onClick={() => { setDrawer(true); setDraftName(''); setDraftDescription(''); setDraftStages(pipelineSeed[0].stages) }}>Crear</button><table className="settings-table"><thead><tr><th>ID</th><th>Pipeline</th><th>Tipo de pipeline</th><th>Activo</th><th>Descripción</th></tr></thead><tbody>{pipelines.map((pipeline) => <tr key={pipeline.id}><td>{pipeline.id}</td><td>{pipeline.name}</td><td>{pipeline.type}</td><td><input type="checkbox" checked={pipeline.active} onChange={(event) => setPipelines((items) => items.map((item) => item.id === pipeline.id ? { ...item, active: event.target.checked } : item))} /></td><td>{pipeline.description}</td></tr>)}</tbody></table><div className="task-workflow-total">Total de ítems: {pipelines.length}</div>{drawer && <><button className="subpage-scrim" onClick={closeDraft} aria-label="Cerrar" /><aside className="subpage-drawer developer-drawer crm-pipeline-drawer"><header><button onClick={closeDraft} aria-label="Cerrar"><X size={17} /></button><h2>Nuevo pipeline</h2><label className="system-check"><input type="checkbox" checked={draftActive} onChange={(event) => setDraftActive(event.target.checked)} />Activo</label></header><nav className="subpage-tabs"><button className={tab === 'Principal' ? 'subpage-tab-active' : ''} onClick={() => setTab('Principal')}>Principal</button><button className={tab === 'Usuarios' ? 'subpage-tab-active' : ''} onClick={() => setTab('Usuarios')}>Usuarios</button></nav>{tab === 'Principal' ? <div className="developer-drawer-content crm-pipeline-form"><div className="crm-pipeline-name-row"><label className="system-field"><span>Nombre <b>*</b></span><input value={draftName} onChange={(event) => setDraftName(event.target.value)} /></label><label className="system-field"><span>Tipo de pipeline</span><select value={draftType} onChange={(event) => setDraftType(event.target.value)}><option>Público</option><option>Privado</option></select></label></div><label className="system-field"><span>Descripción</span><textarea rows={4} value={draftDescription} onChange={(event) => setDraftDescription(event.target.value)} /></label><h3>Etapas</h3>{draftStages.map((stage, index) => <div className="crm-pipeline-stage" key={`${stage.name}-${index}`} style={{ borderLeftColor: stage.color, backgroundColor: `${stage.color}18` }}><span>⠿</span><input value={stage.name} onChange={(event) => setDraftStages((items) => items.map((item, itemIndex) => itemIndex === index ? { ...item, name: event.target.value } : item))} /><input aria-label="Color de etapa" type="color" value={stage.color} onChange={(event) => setDraftStages((items) => items.map((item, itemIndex) => itemIndex === index ? { ...item, color: event.target.value } : item))} /><button onClick={() => setDraftStages((items) => items.filter((_, itemIndex) => itemIndex !== index))}>×</button></div>)}<button className="crm-add-stage" onClick={() => setDraftStages((items) => [...items, { name: 'Nueva etapa', color: pipelineColors[items.length % pipelineColors.length] }])}>Añadir etapa</button></div> : <div className="developer-drawer-content"><div className="developer-info">Solo puedes editar los derechos de acceso en un pipeline privado</div></div>}<footer><button className="system-save" disabled={!draftName.trim()} onClick={savePipeline}>Guardar</button><button onClick={closeDraft}>Cancelar</button></footer></aside></>}{warning && <div className="crm-unsaved-overlay"><div role="alertdialog" aria-modal="true"><div><b>ⓘ　Hay datos sin guardar</b><span>Los cambios realizados no se guardarán.</span></div><footer><button className="system-save" onClick={() => { setWarning(false); setDrawer(false) }}>OK</button><button onClick={() => setWarning(false)}>Cancelar</button></footer></div></div>}</div>
  if (section === 'Referencias') return <div className="system-subpage crm-references"><nav className="subpage-tabs">{Object.keys(crmReferenceSeed).map((name) => <button key={name} className={referenceTab === name ? 'subpage-tab-active' : ''} onClick={() => setReferenceTab(name)}>{name}({references[name]?.length ?? crmReferenceSeed[name].length})</button>)}</nav><h2>{referenceTab === 'Categorías' ? 'Puedes clasificar las cuentas por tu relación, ej: socio, proveedor, competidor' : referenceTab === 'Sectores' ? 'Puedes clasificar las cuentas por sector, ej: Finanzas, TI, Medios' : referenceTab === 'Motivos de pérdida' ? 'Determine los motivos de pérdida de sus oportunidades' : referenceTab === 'Orígenes' ? 'Configura los orígenes de donde estás obteniendo prospectos (oportunidades)' : 'Determina cómo tratarás a tus contactos'}</h2><div className="crm-reference-create"><input placeholder={`Crear ${referenceTab.toLocaleLowerCase('es-PE').replace(/s$/, '')}`} value={referenceName} onChange={(event) => setReferenceName(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') createReference() }} /><button onClick={createReference}>＋</button></div><table className="settings-table"><thead><tr><th>Activo</th><th>id</th><th>Nombre</th><th>{referenceTab === 'Categorías' || referenceTab === 'Sectores' ? 'Cuentas' : referenceTab === 'Tratamientos' ? 'Número de contactos' : 'Ítems'}</th></tr></thead><tbody>{(references[referenceTab] ?? []).map((item) => <tr key={item.id}><td><input type="checkbox" checked={item.active} onChange={(event) => setReferences((current) => ({ ...current, [referenceTab]: current[referenceTab].map((row) => row.id === item.id ? { ...row, active: event.target.checked } : row) }))} /></td><td>{item.id}</td><td>{item.name}</td><td>{item.count}</td></tr>)}</tbody></table></div>
  return <div className="system-subpage crm-settings">{section === 'Ajustes básicos de CRM' ? <><nav className="subpage-tabs">{['Ajustes', 'Roles y permisos', 'Configuración de acceso de usuarios', 'Descripción'].map((name) => <button key={name} className={settingsTab === name ? 'subpage-tab-active' : ''} onClick={() => setSettingsTab(name)}>{name}</button>)}</nav>{settingsTab === 'Ajustes' && <><div className="crm-notice">La funcionalidad de los formularios web se ha trasladado a un módulo separado.</div><div className="task-basic-options">{[
    ['Los usuarios tienen acceso a todas las oportunidades', 'Los usuarios con acceso de “Empleado” al módulo CRM pueden ver todas las oportunidades. Los demás sólo pueden ver las oportunidades asignadas. Tenga en cuenta que los pipelines específicos pueden ser privados, lo que significa que no se pueden ver sin los permisos adecuados.'],
    ['Los usuarios pueden acceder a todas las empresas y contactos', 'Si se configura, los usuarios con el derecho de acceso “Empleado” podrán ver todos los contactos y empresas en el CRM. Si esta opción no está seleccionada, los empleados solo verán los clientes de los que son responsables.'],
    ['Los usuarios pueden ver correos vinculados sin acceder a la cuenta de correo', 'Si se configura, los usuarios podrán ver correos electrónicos de ofertas, tareas, proyectos y clientes incluso sin acceso a la cuenta de correo electrónico conectada desde la que se muestran estos correos electrónicos.'],
    ['Los usuarios pueden eliminar las oportunidades que se les hayan asignado', 'Los usuarios con acceso de “Empleado” en el CRM pueden eliminar las oportunidades asignadas a ellos o aquellas sin ningún asignado.'],
    ['Los administradores de CRM reciben todas las notificaciones sobre oportunidades', 'Los usuarios con acceso de “Administrador” en el módulo CRM recibirán notificaciones de todas las actualizaciones relacionadas con las oportunidades.'],
    ['Recordar los cumpleaños de clientes', 'El recordatorio lo recibe el titular del cliente'],
    ['Habilitar productos en las oportunidades', 'Una vez seleccionada, podrá añadir productos y servicios a las oportunidades, calcular el importe total en función de sus precios, generar facturas y configurar el tipo de estimación de la oportunidad.'],
  ].map(([title, description], index) => <label className="task-setting-option" key={title}><input type="checkbox" checked={crmFlags[index]} onChange={(event) => setCrmFlags((current) => current.map((flag, item) => item === index ? event.target.checked : flag))} /><span><b>{title}</b><small>{description}</small></span></label>)}<button className="system-save" onClick={() => onNotify('Ajustes de CRM guardados')}>Guardar</button></div></>}{settingsTab === 'Roles y permisos' && <div className="task-roles-empty"><h2>No tiene roles de usuario</h2><p>Configure los roles para agrupar a los empleados por departamento o cargo y asigne los permisos adecuados en segundos.</p><button className="system-save">Nuevo grupo</button></div>}{settingsTab === 'Configuración de acceso de usuarios' && <div className="task-user-access"><input placeholder="Buscar" /><table className="settings-table"><thead><tr><th>Nombre</th><th>Correo electrónico</th><th>Grupo de usuarios</th><th>Permisos</th></tr></thead><tbody><tr><td>Eleyas<br /><small>gerente general (Compañía)</small></td><td>gonzalesjenhua@gmail.com</td><td></td><td><select defaultValue="Administrador"><option>Administrador</option><option>Empleado</option></select></td></tr></tbody></table></div>}{settingsTab === 'Descripción' && <div className="task-description"><div className="task-description-image">CRM　 Empresas　 Contactos　 Oportunidades</div><h2>CRM</h2><p>Gestiona tus relaciones con clientes, empresas, contactos y oportunidades en un solo lugar.</p></div>}</> : <div className="crm-required"><nav className="subpage-tabs">{['Oportunidades', 'Empresas', 'Contactos', 'Todas las cuentas'].map((name) => <button key={name} className={tab === name ? 'subpage-tab-active' : ''} onClick={() => setTab(name)}>{name}</button>)}</nav>{tab === 'Todas las cuentas' && <div className="developer-info">Esta lista muestra los campos personalizados del tipo “Empresas y Contactos”. Si un campo es obligatorio, debe completarse tanto en el registro de la empresa como en el del contacto.</div>}<h2>Campos del sistema</h2><table className="settings-table"><thead><tr><th>Nombre</th><th>Campo obligatorio</th></tr></thead><tbody>{(tab === 'Oportunidades' ? ['Oportunidad importe', 'Origen', 'Fecha de inicio', 'Fecha límite', 'Responsable', 'Seguidores', 'Cliente', 'Descripción', 'Archivos', 'Etiquetas', 'Empresa (más)', 'Contacto (más)', 'Correo electrónico', 'Teléfono', 'Sitio web'] : tab === 'Empresas' ? ['Responsable', 'Seguidores', 'Categoría', 'Sector', 'Teléfono', 'Correo electrónico', 'Sitio web', 'Contactos', 'Etiquetas', 'Descripción', 'Archivos', 'Nombre (Detalles)', 'Nombre legal completo', 'Identificación Tributaria Empresarial', 'Control', 'Otro ID', 'Datos bancarios', 'Código Postal (Dirección de facturación)', 'País (Dirección de facturación)', 'Región (Dirección de facturación)', 'Ciudad (Dirección de facturación)', 'Calle, número de casa (Dirección de facturación)'] : ['Título', 'Apellido', 'Segundo nombre', 'Responsable', 'Seguidores', 'Categoría', 'Sector', 'Sitio web', 'Teléfono', 'Correo electrónico', 'Empresas', 'Descripción', 'Etiquetas', 'Archivos', 'Iniciales', 'Nombre completo', 'Cumpleaños', 'Identificación Tributaria Empresarial', 'Detalles', 'Facebook', 'X', 'Skype', 'Telegram', 'LinkedIn', 'Instagram', 'MAX']).map((name) => <tr key={name}><td>{name}</td><td><input type="checkbox" checked={(crmRequiredFields[tab] ?? []).includes(name)} onChange={(event) => setCrmRequiredFields((current) => ({ ...current, [tab]: event.target.checked ? [...(current[tab] ?? []), name] : (current[tab] ?? []).filter((field) => field !== name) }))} /></td></tr>)}</tbody></table><CRMCustomFieldsBlock entity={tab} /></div>}</div>
}

function TaskSettings({ section, onNotify }: SubsectionProps) {
  const [tab, setTab] = useState('Ajustes')
  const [settings, setSettings] = useSavedState('flowlu-task-settings', [false, true, false, true, true, true])
  const [workflows, setWorkflows] = useSavedState<TaskWorkflow[]>('flowlu-task-workflows', [{ id: 1, name: 'Flujo de trabajo predeterminado', description: '', tasks: 61, isDefault: true, stages: defaultTaskStages }])
  const [drawer, setDrawer] = useState(false)
  const [workflowName, setWorkflowName] = useState('')
  const [workflowDescription, setWorkflowDescription] = useState('')
  const [stages, setStages] = useState<WorkflowStage[]>(defaultTaskStages)
  const [stageIndex, setStageIndex] = useState<number | null>(null)
  const saveWorkflow = () => {
    if (!workflowName.trim()) return
    setWorkflows((current) => [...current, { id: Date.now(), name: workflowName.trim(), description: workflowDescription, tasks: 0, isDefault: false, stages }])
    setDrawer(false); setWorkflowName(''); setWorkflowDescription(''); setStages(defaultTaskStages)
    onNotify('Flujo de trabajo guardado')
  }
  const content = section === 'Ajustes básicos de tareas' ? <><nav className="subpage-tabs task-settings-tabs">{['Ajustes', 'Roles y permisos', 'Configuración de acceso de usuarios', 'Descripción'].map((item) => <button key={item} className={tab === item ? 'subpage-tab-active' : ''} onClick={() => setTab(item)}>{item}</button>)}</nav>{tab === 'Ajustes' && <div className="task-basic-options">{[
    ['Aprobación de tareas', 'De forma predeterminada, cada tarea se enviará automáticamente para revisión del propietario.'],
    ['Marcar automáticamente una tarea principal como completada cuando se completen todas sus subtareas', 'Cerrar automáticamente una tarea principal una vez que todas sus subtareas se hayan movido al estado Completado.'],
    ['Campo de informe de tarea de usuario', 'Esta configuración activa el campo heredado “informe” en la página de la tarea.'],
    ['Los usuarios pueden ver correos vinculados sin acceder a la cuenta de correo', 'Los usuarios pueden ver correos vinculados a tareas incluso si no tienen acceso a la cuenta de correo asociada a estos correos.'],
    ['Barra de progreso de la tarea', 'Rastrea automáticamente el progreso de la tarea. Basado en subtareas y checklists, o en el estado de la tarea si estos no están disponibles.'],
    ['Configuración de dependencia bloqueante', 'Si está activado, bloquea el cambio de estado de la tarea hasta que se cumpla la condición del enlace. Si está desactivado, el enlace permanece como una sugerencia visual y los estados se cambian libremente.'],
  ].map(([title, description], index) => <label className="task-setting-option" key={title}><input type="checkbox" checked={settings[index]} onChange={(event) => setSettings((current) => current.map((value, item) => item === index ? event.target.checked : value))} /><span><b>{title}</b><small>{description}</small></span></label>)}<button className="system-save" onClick={() => onNotify('Ajustes de tareas guardados')}>Guardar</button></div>}{tab === 'Roles y permisos' && <div className="task-roles-empty"><h2>No tiene roles de usuario</h2><p>Configure los roles para agrupar a los empleados por departamento o cargo y asigne los permisos adecuados en segundos.</p><button className="system-save" onClick={() => onNotify('Formulario de nuevo grupo')}>Nuevo grupo</button><div className="task-roles-preview"><div className="task-role-preview-list"><span>Search　　Default　　＋</span><span>✓　Marketing　　Marketing managers, content writers</span><span>✓　Designers　　UI/UX designers, graphic designers</span><span>✓　Developers</span><span>✓　SEO Experts</span></div><div><b>Designers</b><p>Main　 Access　 Users</p><hr />Add-ons<p>Tasks　　Administrator</p><p>CRM　　Access denied</p><p>Projects　　Administrator</p></div></div></div>}{tab === 'Configuración de acceso de usuarios' && <div className="task-user-access"><input placeholder="Buscar" /><table className="settings-table"><thead><tr><th>Nombre</th><th>Correo electrónico</th><th>Grupo de usuarios</th><th>Permisos</th></tr></thead><tbody><tr><td>🟠 Eleyas<br /><small>gerente general (Compañía)</small></td><td>gonzalesjenhua@gmail.com</td><td></td><td><select defaultValue="Administrador"><option>Administrador</option><option>Acceso regular</option><option>Acceso denegado</option></select></td></tr></tbody></table></div>}{tab === 'Descripción' && <div className="task-description"><div className="task-description-image">Tareas　 ·　 Kanban Board　 ·　 List View</div><h2>Tareas</h2><p>Supervisa tus tareas y gestiona fácilmente las asignaciones del equipo. Este módulo te ofrece todas las herramientas necesarias para mantener la organización y asegurar que las tareas se completen con eficiencia.</p><h3>Funciones:</h3><ul><li>Tres modos de visualización: GTD, Kanban y vista de lista</li><li>Etapas del flujo de trabajo personalizables según tus procesos</li><li>Automatización del flujo de trabajo basada en condiciones establecidas</li><li>Aprobación de tareas por parte del propietario para control de calidad</li><li>Asignación de roles: responsable, seguidores y colaboradores</li><li>Comentarios en las tareas para facilitar la comunicación</li></ul><a href="#">Guía de configuración</a></div>}</> : section === 'Flujos de trabajo' ? <div className="task-workflow-page"><button className="system-save" onClick={() => setDrawer(true)}>Crear</button><table className="settings-table"><thead><tr><th>ID</th><th>Nombre</th><th>Tareas</th><th>Defecto</th></tr></thead><tbody>{workflows.map((workflow) => <tr key={workflow.id}><td>{workflow.id}</td><td>{workflow.name}</td><td>{workflow.tasks}</td><td><input type="checkbox" checked={workflow.isDefault} onChange={() => setWorkflows((current) => current.map((item) => ({ ...item, isDefault: item.id === workflow.id })))} /></td></tr>)}</tbody></table><div className="task-workflow-total">Total de ítems: {workflows.length}</div></div> : <div className="task-required-fields"><h3>Campos del sistema</h3><table className="settings-table"><thead><tr><th>Nombre</th><th>Campo obligatorio</th></tr></thead><tbody>{['Responsable', 'Titular', 'Colaboradores', 'Seguidores', 'Fecha de inicio', 'Fecha límite', 'Descripción', 'Tiempo estimado', 'Etiquetas', 'Archivos'].map((item) => <tr key={item}><td>{item}</td><td></td></tr>)}</tbody></table><h3>Campos personalizados</h3><button className="system-save" onClick={() => onNotify('Selecciona un campo personalizado')}>Agregar campo</button><table className="settings-table"><thead><tr><th>ID</th><th>Nombre</th><th>Campo obligatorio</th></tr></thead><tbody /></table><p>Total: 0</p></div>
  return <div className="system-subpage task-settings">{content}{drawer && <><button className="subpage-scrim" onClick={() => setDrawer(false)} aria-label="Cerrar" /><aside className="subpage-drawer developer-drawer"><header><button onClick={() => setDrawer(false)} aria-label="Cerrar"><X size={17} /></button><h2>Nuevo flujo de trabajo</h2></header><div className="developer-drawer-content task-workflow-form"><label className="system-field"><span>Nombre <b>*</b></span><input value={workflowName} onChange={(event) => setWorkflowName(event.target.value)} /></label><label className="system-field"><span>Descripción</span><textarea rows={3} value={workflowDescription} onChange={(event) => setWorkflowDescription(event.target.value)} /></label><div className="system-field"><span>Etapas y estados</span>{stages.map((stage, index) => <button className="task-stage-row" key={`${stage.name}-${index}`} onClick={() => setStageIndex(index)}><span style={{ borderColor: stage.color }}>{stage.name}</span><b style={{ background: stage.color }}>{stage.status}</b></button>)}<button className="task-stage-add" onClick={() => { setStages((current) => [...current, { name: 'Nueva etapa', status: 'En curso', color: '#ffad00', description: '' }]); setStageIndex(stages.length) }}>Crear etapas</button></div></div><footer><button className="system-save" disabled={!workflowName.trim()} onClick={saveWorkflow}>Guardar</button><button onClick={() => setDrawer(false)}>Cancelar</button></footer></aside></>}{stageIndex !== null && <div className="task-stage-editor"><h2>Nueva etapa</h2><label>Estado<select value={stages[stageIndex]?.status} onChange={(event) => setStages((current) => current.map((stage, index) => index === stageIndex ? { ...stage, status: event.target.value } : stage))}>{['Pendiente', 'En curso', 'Terminado'].map((status) => <option key={status}>{status}</option>)}</select></label><label>Nombre<input value={stages[stageIndex]?.name} onChange={(event) => setStages((current) => current.map((stage, index) => index === stageIndex ? { ...stage, name: event.target.value } : stage))} /></label><label>Descripción<textarea value={stages[stageIndex]?.description} onChange={(event) => setStages((current) => current.map((stage, index) => index === stageIndex ? { ...stage, description: event.target.value } : stage))} /></label><button className="system-save" onClick={() => setStageIndex(null)}>Guardar</button><button onClick={() => setStageIndex(null)}>Cancelar</button></div>}</div>
}

const customFieldTypes = ['Texto', 'Texto multilineal', 'Entero', 'Precio', 'Fecha', 'Fecha y hora', 'Lista desplegable', 'Lista múltiple', 'Archivo', 'Usuario', 'No precisamente', 'Numeración automática', 'Número (número fraccionario en formato decimal)', 'Contraseña', 'Teléfono', 'Por ciento', 'Fórmula', 'Plantilla', 'Relación con otros elementos', 'Enlace']
type CustomField = { id: string; name: string; type: string; required: boolean; visible: boolean; filterable: boolean }
const customFieldSeed: Record<string, CustomField[]> = {
  Project: [
    { id: 'cf_4', name: 'Mejor método de contacto', type: 'Lista desplegable', required: true, visible: true, filterable: false },
    { id: 'cf_7', name: 'Dirección de la propiedad', type: 'Texto multilineal', required: true, visible: true, filterable: false },
  ],
  Opportunities: [
    { id: 'cf_1', name: '¿Cliente recurrente?', type: 'No precisamente', required: true, visible: true, filterable: false },
    { id: 'cf_3', name: 'Mejor método de contacto', type: 'Lista desplegable', required: true, visible: true, filterable: false },
  ],
  'Organizational Structure': [{ id: 'cf_46', name: 'Función', type: 'Texto multilineal', required: true, visible: true, filterable: false }],
  'Selección de materiales para un proyecto de diseño de interiores': [
    { id: 'cf_8', name: 'Artículo', type: 'Texto', required: true, visible: true, filterable: false },
    { id: 'cf_9', name: 'Descripción', type: 'Texto multilineal', required: true, visible: true, filterable: false },
    { id: 'cf_10', name: 'Área', type: 'Lista desplegable', required: true, visible: true, filterable: false },
    { id: 'cf_11', name: 'Precio', type: 'Precio', required: true, visible: true, filterable: false },
    { id: 'cf_12', name: 'Cantidad', type: 'Entero', required: true, visible: true, filterable: false },
    { id: 'cf_13', name: 'Proveedor', type: 'Cuenta de CRM', required: true, visible: true, filterable: false },
    { id: 'cf_14', name: 'Costo total, $', type: 'Fórmula', required: true, visible: true, filterable: false },
  ],
  'Dirección del cliente': [
    { id: 'cf_16', name: 'Número del edificio', type: 'Entero', required: true, visible: true, filterable: false },
    { id: 'cf_17', name: 'Dirección de la calle', type: 'Texto', required: true, visible: true, filterable: false },
    { id: 'cf_18', name: 'Estado', type: 'Texto', required: true, visible: true, filterable: false },
    { id: 'cf_19', name: 'Ciudad', type: 'Texto', required: true, visible: true, filterable: false },
    { id: 'cf_20', name: 'Código postal', type: 'Texto', required: true, visible: true, filterable: false },
    { id: 'cf_21', name: 'Oportunidad', type: 'Oportunidad', required: true, visible: true, filterable: false },
  ],
  'Contrato de servicios': [
    { id: 'cf_22', name: 'Document number', type: 'Numeración automática', required: true, visible: true, filterable: false },
    { id: 'cf_23', name: 'Date', type: 'Fecha', required: true, visible: true, filterable: false },
    { id: 'cf_24', name: 'Contract start date', type: 'Fecha', required: true, visible: true, filterable: false },
    { id: 'cf_25', name: 'Contract expiration date', type: 'Fecha', required: true, visible: true, filterable: false },
    { id: 'cf_26', name: 'User', type: 'Usuario', required: true, visible: true, filterable: false },
    { id: 'cf_27', name: 'Organization', type: 'Organización', required: true, visible: true, filterable: false },
    { id: 'cf_28', name: 'Bank Account', type: 'Cuenta de la organización', required: true, visible: true, filterable: false },
    { id: 'cf_29', name: 'CRM Account', type: 'Cuenta de CRM', required: true, visible: true, filterable: false },
    { id: 'cf_30', name: 'Contact', type: 'Contacto', required: true, visible: true, filterable: false },
    { id: 'cf_31', name: 'Opportunity', type: 'Oportunidad', required: true, visible: true, filterable: false },
    { id: 'cf_32', name: 'Project', type: 'Proyecto', required: true, visible: true, filterable: false },
    ...['Timeline of liabilities', 'Warranty period', 'Supply date', 'Organization: Legal Name', 'Organization: Manager Full Name', 'Organization: Full name of subscriber', 'Organization: Billing Address', 'Organization: VAT', 'CRM Account: Name', 'CRM Account: VAT', 'CRM Account: Bank Details', 'CRM Account: Other ID', 'CRM Account: VAT 2'].map((name, index) => ({ id: `cf_${33 + index}`, name, type: name === 'Supply date' ? 'Fecha' : 'Texto', required: true, visible: true, filterable: false })),
  ],
}

function CustomFieldsSettings() {
  const [fields, setFields] = useSavedState<Record<string, CustomField[]>>('flowlu-custom-fields', customFieldSeed)
  const [activeEntity, setActiveEntity] = useState<string | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [fieldName, setFieldName] = useState('')
  const [fieldType, setFieldType] = useState(customFieldTypes[0])
  useEffect(() => {
    const missing = Object.fromEntries(Object.entries(customFieldSeed).filter(([entity]) => !(entity in fields)))
    if (Object.keys(missing).length) setFields((current) => ({ ...missing, ...current }))
  }, [fields, setFields])
  const updateField = (entity: string, id: string, key: 'required' | 'visible' | 'filterable', value: boolean) => setFields((current) => ({ ...current, [entity]: (current[entity] ?? []).map((field) => field.id === id ? { ...field, [key]: value } : field) }))
  const saveField = () => {
    if (!activeEntity || !fieldName.trim()) return
    setFields((current) => {
      const existing = current[activeEntity] ?? []
      const maxId = existing.reduce((max, field) => Math.max(max, Number(field.id.replace(/\\D/g, '')) || 0), 0)
      return { ...current, [activeEntity]: [...existing, { id: `cf_${maxId + 1}`, name: fieldName.trim(), type: fieldType, required: false, visible: true, filterable: false }] }
    })
    setCreateOpen(false)
    setFieldName('')
  }
  const renderGroup = (title: string, items: readonly (readonly [string, typeof BriefcaseBusiness])[], className = '') => <section className={`custom-fields-card ${className}`}><h2>{title}</h2><div className="custom-fields-items">{items.map(([label, Icon]) => <button className="custom-fields-item" key={label} onClick={() => setActiveEntity(label)}><Icon size={14} /><span>{label}</span></button>)}</div></section>
  return <div className="system-subpage custom-fields-settings"><section className="custom-fields-card custom-fields-primary"><h2>Principal</h2><div className="custom-fields-items">{principalCustomFields.map(([label, Icon]) => <button className="custom-fields-item" key={label} onClick={() => setActiveEntity(label)}><Icon size={14} /><span>{label}</span></button>)}</div></section>{renderGroup('Listas personalizadas', [['Selección de materiales para un proyecto de diseño de interiores', List], ['Dirección del cliente', CarFront]])}{renderGroup('Tipos de documentos', [['Contrato de servicios', FileText]])}{renderGroup('Base de conocimientos', [['Knowledge base fields', LifeBuoy], ['Knowledge base articles fields', LifeBuoy], ['Centro de conocimientos para empresas de construcción', LifeBuoy]])}
    {activeEntity && <><button className="subpage-scrim" aria-label="Cerrar campos personalizados" onClick={() => { setActiveEntity(null); setCreateOpen(false) }} /><aside className="subpage-drawer custom-fields-drawer"><header><button onClick={() => { setActiveEntity(null); setCreateOpen(false) }} aria-label="Cerrar"><X size={17} /></button><h2>{activeEntity}</h2></header><div className="custom-fields-drawer-content"><button className="system-save custom-field-add" onClick={() => setCreateOpen(true)}>Agregar campo</button><div className="custom-fields-table-wrap"><table className="settings-table custom-fields-table"><thead><tr><th></th><th>ID</th><th>Nombre</th><th>Tipo</th><th><Check size={17} /></th><th><Eye size={17} /></th><th><Filter size={17} /></th></tr></thead><tbody>{(fields[activeEntity] ?? []).map((field) => <tr key={field.id}><td></td><td>{field.id}</td><td>{field.name}</td><td>{field.type}</td>{(['required', 'visible', 'filterable'] as const).map((key) => <td key={key}><input aria-label={`${field.name}: ${key}`} type="checkbox" checked={field[key]} onChange={(event) => updateField(activeEntity, field.id, key, event.target.checked)} /></td>)}</tr>)}</tbody></table></div><p className="custom-fields-total">Total: {(fields[activeEntity] ?? []).length}</p></div></aside></>}
    {activeEntity && createOpen && <><button className="subpage-scrim custom-field-create-scrim" aria-label="Cerrar nuevo campo" onClick={() => setCreateOpen(false)} /><aside className="subpage-drawer custom-field-create-drawer"><header><h2>Nuevo campo</h2><button onClick={() => setCreateOpen(false)} aria-label="Cerrar"><X size={17} /></button></header><div className="custom-field-create-content"><label className="system-field"><span>Nombre</span><input autoFocus value={fieldName} onChange={(event) => setFieldName(event.target.value)} /></label><label className="system-field"><span>Tipo de campo</span><select value={fieldType} onChange={(event) => setFieldType(event.target.value)}>{customFieldTypes.map((type) => <option key={type}>{type}</option>)}</select></label></div><footer><button onClick={() => setCreateOpen(false)}>Cancelar</button><button className="system-save" disabled={!fieldName.trim()} onClick={saveField}>Guardar</button></footer></aside></>}
  </div>
}

export default function SystemSettingsSubsections({ section, onNotify }: SubsectionProps) {
  if (['Ajustes básicos de CRM', 'Referencias', 'Pipelines', 'Campos obligatorios de CRM'].includes(section)) return <CRMSettings section={section} onNotify={onNotify} />
  if (['Ajustes básicos de tareas', 'Flujos de trabajo', 'Campos obligatorios'].includes(section)) return <TaskSettings section={section} onNotify={onNotify} />
  if (section === 'Para desarrolladores') return <DeveloperSettings section={section} onNotify={onNotify} />
  if (section === 'Campos personalizados') return <CustomFieldsSettings />
  if (section === 'Configuración de fecha y hora') return <DateTimeSettings section={section} onNotify={onNotify} />
  if (section === 'Etiquetas') return <TagsSettings section={section} onNotify={onNotify} />
  if (section === 'Gestión de almacenamiento') return <StorageSettings section={section} onNotify={onNotify} />
  if (['Identidad de Marca', 'Plantillas de Mensajes', 'Dominio de correo electrónico'].includes(section)) return <CustomizationSettings section={section} onNotify={onNotify} />
  return <MobileAppSettings section={section} onNotify={onNotify} />
}

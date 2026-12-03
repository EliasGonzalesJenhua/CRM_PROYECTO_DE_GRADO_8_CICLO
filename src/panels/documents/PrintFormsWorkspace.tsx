import { useState } from 'react'
import { Check, ChevronDown, Eye, Filter, MoreVertical, Pencil, Plus, X } from 'lucide-react'
import './PrintFormsWorkspace.css'
import './DocumentTypeDrawers.css'
import './PrintDrawerLayout.css'

type FormCard = { name: string; type: string; active: boolean; preview: 'invoice' | 'estimate' | 'contract' }
type FormGroup = { id: string; title: string; forms: FormCard[] }

const initialGroups: FormGroup[] = [
  { id: 'invoices', title: 'Formularios para facturas', forms: [
    { name: 'Factura', type: 'Factura', active: true, preview: 'invoice' },
    { name: 'Invoice Template (international)', type: 'Factura', active: true, preview: 'invoice' },
    { name: 'Invoice (Germany)', type: 'Factura', active: false, preview: 'invoice' },
  ] },
  { id: 'proposals', title: 'Formularios para propuestas', forms: [
    { name: 'Estimación de costos', type: 'Propuesta', active: true, preview: 'estimate' },
    { name: 'Estimate', type: 'Propuesta', active: true, preview: 'estimate' },
  ] },
  { id: 'contracts', title: 'Contrato de servicios', forms: [
    { name: 'Contrato', type: 'Contrato de servicios', active: true, preview: 'contract' },
  ] },
]

export default function PrintFormsWorkspace({ onNotify }: { onNotify: (message: string) => void }) {
  const [groups, setGroups] = useState(initialGroups)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ invoices: true, proposals: true, contracts: true })
  const [drawer, setDrawer] = useState<'form' | 'type' | null>(null)
  const [formGroup, setFormGroup] = useState('invoices')
  const [contractName, setContractName] = useState('')
  const [editingContract, setEditingContract] = useState(false)

  const selectForm = (groupId: string, formName: string) => {
    setGroups(current => current.map(group => group.id !== groupId ? group : {
      ...group,
      forms: group.forms.map(form => form.name === formName ? { ...form, active: !form.active } : form),
    }))
    onNotify(`Estado de publicación actualizado: ${formName}`)
  }

  return <div className="print-forms-workspace">
    <header className="print-forms-heading"><h2>Formularios</h2><div><button onClick={() => setDrawer('type')}>Crear un tipo de documento</button><button className="primary" onClick={() => { setFormGroup('invoices'); setDrawer('form') }}>Crear un formulario</button></div></header>
    <div className="print-forms-groups">{groups.map(group => <section className="print-forms-group" key={group.id}>
      <header><div>{editingContract && group.id === 'contracts' ? <input aria-label="Nombre del tipo de documento" value={contractName || group.title} onChange={event => setContractName(event.target.value)} onBlur={() => { if (contractName.trim()) setGroups(current => current.map(item => item.id === group.id ? { ...item, title: contractName.trim() } : item)); setEditingContract(false) }} onKeyDown={event => { if (event.key === 'Enter') { event.currentTarget.blur() } }} autoFocus /> : <h3>{group.title}</h3>}{group.id === 'contracts' && <button className="edit-form-group" aria-label="Editar nombre de categoría" onClick={() => { setContractName(group.title); setEditingContract(true) }}><Pencil size={15} /></button>}</div><button className="toggle-form-group" aria-label={`${expanded[group.id] ? 'Contraer' : 'Expandir'} ${group.title}`} onClick={() => setExpanded(current => ({ ...current, [group.id]: !current[group.id] }))}><ChevronDown size={17} className={expanded[group.id] ? '' : 'collapsed'} /></button></header>
      {expanded[group.id] && <div className="print-form-cards">{group.forms.map(form => <button key={form.name} className="print-form-card" onClick={() => selectForm(group.id, form.name)} aria-pressed={form.active}>
        <div className={`print-form-preview preview-${form.preview}`}><DocumentPreview kind={form.preview} /><span className="print-form-status" title={form.active ? 'Publicado' : 'No publicado'}>{form.active ? <Check size={14} /> : null}</span></div><span className="print-form-name">{form.name}</span>
      </button>)}<button className="print-form-card create-form-card" onClick={() => { setFormGroup(group.id); setDrawer('form') }}><span className="create-form-icon"><Plus size={20} /></span><span>Crear un<br />formulario</span></button></div>}
    </section>)}</div>
    {drawer === 'type' && <DocumentTypeDrawer onClose={() => setDrawer(null)} onSave={name => { const id = `type-${Date.now()}`; setGroups(current => [...current, { id, title: name, forms: [] }]); setExpanded(current => ({ ...current, [id]: true })); onNotify(`Tipo de documento creado: ${name}`); setDrawer(null) }} />}
    {drawer === 'form' && <NewPrintFormDrawer groups={groups} initialGroup={formGroup} onClose={() => setDrawer(null)} onSave={(name, groupId) => { setGroups(current => current.map(group => group.id === groupId ? { ...group, forms: [...group.forms, { name, type: group.title, active: false, preview: groupId === 'proposals' ? 'estimate' : groupId === 'contracts' ? 'contract' : 'invoice' }] } : group)); onNotify(`Formulario creado: ${name}`); setDrawer(null) }} />}
  </div>
}

function DocumentPreview({ kind }: { kind: FormCard['preview'] }) {
  const lines = kind === 'contract' ? 7 : kind === 'estimate' ? 8 : 6
  return <div className="document-preview-paper"><div className="document-preview-brand" /><div className="document-preview-heading" /><div className="document-preview-columns"><i /><i /></div><div className="document-preview-lines">{Array.from({ length: lines }, (_, index) => <i key={index} />)}</div><div className="document-preview-total" /></div>
}

function DocumentTypeDrawer({ onClose, onSave }: { onClose: () => void; onSave: (name: string) => void }) {
  const [tab, setTab] = useState<'settings' | 'email'>('settings')
  const [name, setName] = useState('Nuevo tipo de documento')
  const [fields, setFields] = useState(['Número de documento', 'Organización', 'Cliente', 'Signatario'])
  const [confirmClose, setConfirmClose] = useState(false)
  const close = () => setConfirmClose(true)
  return <div className="print-form-drawer-backdrop"><aside className="print-form-drawer document-type-drawer"><header><button aria-label="Cerrar" onClick={close}><X size={18} /></button><div><input className="document-type-title" aria-label="Nombre del tipo de documento" value={name} onChange={event => setName(event.target.value)} /><nav><button className={tab === 'settings' ? 'active' : ''} onClick={() => setTab('settings')}>Ajustes</button><button className={tab === 'email' ? 'active' : ''} onClick={() => setTab('email')}>Plantillas de correo</button></nav></div><button className="drawer-more" aria-label="Más opciones"><MoreVertical size={19} /></button></header>
    <div className="document-type-body">{tab === 'settings' ? <><div className="document-field-actions"><button className="primary" onClick={() => setFields(current => [...current, `Nuevo campo ${current.length - 3}`])}>Agregar campo</button></div><div className="document-fields-table"><table><thead><tr><th><input type="checkbox" aria-label="Seleccionar todos los campos" /></th><th>ID...</th><th>Nombre</th><th></th><th><Check size={16} /></th><th><Eye size={16} /></th><th><Filter size={16} /></th></tr></thead><tbody>{fields.map((field, index) => <tr key={`${field}-${index}`}><td><input type="checkbox" aria-label={`Seleccionar ${field}`} /></td><td className="field-id">cf_{60 + index}</td><td><span>{field}</span><small><b>API</b> de webhook&nbsp; cf_{['print_number', 'org', 'crm_account', 'crm_contact'][index] || `field_${index}`}</small></td><td>{index === 0 ? 'Numeración automática' : index === 1 ? 'Organización' : index === 2 ? 'Cuenta de CRM' : index === 3 ? 'Contacto' : 'Texto'}</td><td><input type="checkbox" defaultChecked aria-label={`${field} requerido`} /></td><td><input type="checkbox" defaultChecked aria-label={`${field} visible`} /></td><td><input type="checkbox" aria-label={`${field} filtrable`} /></td></tr>)}</tbody></table></div><p className="fields-total">Total: {fields.length}</p></> : <div className="email-template-content"><label>Su<input /></label><div className="email-message-label">Mensaje <button>Expandir</button></div><div className="email-editor"><div className="email-editor-tools">‹›　¶　 B　 I　 S　 ☷　▧　▣　▦　↪　—　☰　 A　⛶</div><div className="email-message-preview"><p className="email-logo-token">#LOGOTIPO_ORG#</p><article><b>Hola #CUSTOMER_CONTACT_FIRST_NAME#,</b><p>Aquí está su #DOCUMENT_TYPE_NAME#.<br />Puede descargarlo o verlo en su navegador usando el enlace a continuación:</p><button>Ver documento</button><p>Saludos,</p></article></div></div></div>}</div>
    <footer><button className="primary" onClick={() => name.trim() && onSave(name.trim())}>Guardar</button><button onClick={close}>Cancelar</button></footer>
    {confirmClose && <div className="unsaved-confirm"><section><header><span>!</span><div><b>Hay datos sin guardar</b><small>Los cambios realizados no se guardarán.</small></div></header><footer><button onClick={onClose}>De acuerdo</button><button onClick={() => setConfirmClose(false)}>Cancelar</button></footer></section></div>}
  </aside></div>
}

function NewPrintFormDrawer({ groups, initialGroup, onClose, onSave }: { groups: FormGroup[]; initialGroup: string; onClose: () => void; onSave: (name: string, groupId: string) => void }) {
  const initialTab = initialGroup === 'proposals' ? 'proposals' : initialGroup === 'contracts' ? 'contracts' : initialGroup.startsWith('type-') ? initialGroup : 'invoices'
  const [tab, setTab] = useState(initialTab)
  const [selected, setSelected] = useState('')
  const [createOwn, setCreateOwn] = useState(false)
  const [name, setName] = useState('')
  const [docx, setDocx] = useState('')
  const activeGroup = groups.find(group => group.id === tab) || groups[0]
  const templateNames = tab === 'invoices' ? ['Factura (Alemania)', 'Factura (internacional)'] : tab === 'proposals' ? ['Estimar'] : tab === 'contracts' ? ['Contrato'] : []
  const create = () => { const formName = name.trim() || selected || docx.replace(/\.docx$/i, '') || 'Formulario personalizado'; onSave(formName, activeGroup.id) }
  return <div className="print-form-drawer-backdrop"><aside className="print-form-drawer new-print-form-drawer"><header><button aria-label="Cerrar" onClick={onClose}><X size={18} /></button><h3>Nueva forma de impresión</h3></header><nav className="print-form-category-tabs">{groups.map(group => <button key={group.id} className={tab === group.id ? 'active' : ''} onClick={() => { setTab(group.id); setSelected(''); setCreateOwn(false) }}>{group.id === 'invoices' ? 'Facturas' : group.id === 'proposals' ? 'Propuestas' : group.title}</button>)}</nav><div className="new-print-form-content"><h4>Plantillas para formularios impresos</h4><div className="print-template-options">{templateNames.map(template => <button key={template} className={selected === template ? 'selected' : ''} onClick={() => { setSelected(template); setCreateOwn(false) }}><div className="template-option-preview"><DocumentPreview kind={tab === 'proposals' ? 'estimate' : tab === 'contracts' ? 'contract' : 'invoice'} /></div><span>{template}</span></button>)}<button className={createOwn ? 'selected' : ''} onClick={() => { setCreateOwn(true); setSelected('') }}><div className="template-option-preview"><DocumentPreview kind={tab === 'proposals' ? 'estimate' : tab === 'contracts' ? 'contract' : 'invoice'} /></div><span>Crea tu propio</span></button></div>{tab === 'contracts' && <><h4>Basado en</h4><div className="print-template-options"><button onClick={() => setSelected('Contrato')}><div className="template-option-preview"><DocumentPreview kind="contract" /></div><span>Contrato</span></button></div></>}{(createOwn || selected) && <label className="new-form-name">Nombre del formulario<input autoFocus value={name} onChange={event => setName(event.target.value)} placeholder="Escribe un nombre" /></label>}</div><footer className="print-form-import-footer"><label>Importar desde .docx<input type="file" accept=".docx" onChange={event => setDocx(event.target.files?.[0]?.name || '')} />{docx && <small>{docx}</small>}</label><button className="primary" onClick={create} disabled={!selected && !createOwn && !docx}>Crear</button></footer></aside></div>
}

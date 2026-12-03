import { useState } from 'react'
import { Download, FileText, MoreVertical, Search, Settings, Upload, X } from 'lucide-react'
import PrintFormsWorkspace from './PrintFormsWorkspace'
import './DocumentsWorkspace.css'

type DocumentItem = { name: string; detail: string; type: string }
const sharedDocuments: DocumentItem[] = [
  { name: 'Planos arquitectónicos.pdf', detail: 'Construcción de casas personalizadas · PDF', type: 'PDF' },
  { name: 'Presupuesto de materiales.xlsx', detail: 'Adquisiciones · Hoja de cálculo', type: 'XLSX' },
  { name: 'Contrato de servicios.docx', detail: 'Clientes · Documento', type: 'DOCX' },
]

export default function DocumentsWorkspace({ onNotify }: { onNotify: (message: string) => void }) {
  const [section, setSection] = useState<'Formularios de impresión' | 'Documentos' | null>(null)
  const [query, setQuery] = useState('')
  const [uploadOpen, setUploadOpen] = useState(false)
  const items = sharedDocuments.filter(item => `${item.name} ${item.detail} ${item.type}`.toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es')))
  const upload = (files: FileList | null) => {
    if (!files?.length) return
    onNotify(`${files.length} archivo${files.length === 1 ? '' : 's'} listo${files.length === 1 ? '' : 's'} para subir`)
    setUploadOpen(false)
  }

  return <div className="documents-module">
    <aside className="documents-module-sidebar">
      <header><h1>Documentos</h1></header>
      <nav>{(['Formularios de impresión', 'Documentos'] as const).map(item => <button key={item} className={section === item ? 'active' : ''} onClick={() => { setSection(item); setQuery('') }}>{item}</button>)}</nav>
    </aside>
    <main className="documents-module-content">
      {section === 'Formularios de impresión' && <PrintFormsWorkspace onNotify={onNotify} />}
      {section === 'Documentos' && <>
        <header className="documents-content-heading"><div><h2>Documentos</h2><p>Archivos y documentos compartidos en el espacio de trabajo.</p></div><div><button className="documents-upload-button" onClick={() => setUploadOpen(true)}><Upload size={15} /> Subir documento</button><button className="documents-settings-button" aria-label="Ajustes de documentos" onClick={() => onNotify('Ajustes de documentos')}><Settings size={18} /></button></div></header>
        <div className="documents-content-toolbar"><label><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar" /><Search size={16} /></label><span /><button aria-label="Descargar" onClick={() => onNotify('Descargar documentos')}><Download size={17} /></button><button aria-label="Configurar lista" onClick={() => onNotify('Configurar lista')}><Settings size={17} /></button></div>
        <div className="documents-content-table"><table><thead><tr><th><input type="checkbox" aria-label="Seleccionar todos" /></th><th>Nombre</th><th>Tipo de archivo</th><th>Ubicación</th><th>Organización</th><th>Acción</th></tr></thead><tbody>{items.map(item => <tr key={item.name}><td><input type="checkbox" aria-label={`Seleccionar ${item.name}`} /></td><td><span className="documents-row-name"><FileText size={16} /><span><b>{item.name}</b><small>{item.detail}</small></span></span></td><td>{item.type}</td><td>{item.detail.split(' · ')[0]}</td><td>Empresa de Arquitectura y Construcción</td><td><button aria-label={`Más acciones para ${item.name}`} onClick={() => onNotify(`Acciones para ${item.name}`)}><MoreVertical size={17} /></button></td></tr>)}{items.length === 0 && <tr><td colSpan={6} className="documents-no-results">No se encontraron resultados</td></tr>}</tbody><tfoot><tr><td colSpan={6}>Mostrando {items.length ? `1-${items.length} de ${items.length}` : '0 resultados'}</td></tr></tfoot></table></div>
      </>}
      {uploadOpen && <div className="documents-upload-overlay"><button aria-label="Cerrar subida" onClick={() => setUploadOpen(false)} /><section><header><h3>Subir documento</h3><button aria-label="Cerrar" onClick={() => setUploadOpen(false)}><X size={18} /></button></header><label>Selecciona uno o varios archivos<input type="file" multiple onChange={event => upload(event.target.files)} /></label><button onClick={() => setUploadOpen(false)}>Cancelar</button></section></div>}
    </main>
  </div>
}

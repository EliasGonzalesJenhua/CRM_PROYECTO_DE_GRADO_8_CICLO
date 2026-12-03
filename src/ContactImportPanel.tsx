import { useMemo, useState } from 'react'
import { FileText, X } from 'lucide-react'
import './ContactImportPanel.css'

type ImportPanelProps = { onClose: () => void; onNotify: (message: string) => void }

const parseCsvLine = (line: string) => {
  const values: string[] = []
  let value = ''
  let quoted = false
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index]
    if (char === '"' && line[index + 1] === '"' && quoted) { value += '"'; index += 1 }
    else if (char === '"') quoted = !quoted
    else if (char === ',' && !quoted) { values.push(value.trim()); value = '' }
    else value += char
  }
  values.push(value.trim())
  return values
}

const contactFields = ['Nombre', 'Apellido', 'Correo electrónico', 'Teléfono', 'Empresa', 'Cargo', 'Sitio web', 'No importar']

export default function ContactImportPanel({ onClose, onNotify }: ImportPanelProps) {
  const [step, setStep] = useState(1)
  const [file, setFile] = useState<File | null>(null)
  const [csvText, setCsvText] = useState('')
  const [headers, setHeaders] = useState<string[]>([])
  const [mapping, setMapping] = useState<Record<string, string>>({})
  const [encoding, setEncoding] = useState('Detectar automáticamente')
  const [separator, setSeparator] = useState('Detectar automáticamente')
  const [hasHeader, setHasHeader] = useState(true)
  const [responsible, setResponsible] = useState('Eleyas')
  const [nameFormat, setNameFormat] = useState('John Wick')
  const [duplicateAction, setDuplicateAction] = useState('Omitir duplicados')
  const lines = useMemo(() => csvText.split(/\r?\n/).filter((line) => line.trim()), [csvText])

  const selectFile = async (selected: File | undefined) => {
    if (!selected) return
    if (!selected.name.toLocaleLowerCase().endsWith('.csv')) { onNotify('Selecciona un archivo CSV'); return }
    const text = await selected.text()
    const firstLine = text.split(/\r?\n/, 1)[0] ?? ''
    const detectedSeparator = firstLine.includes(';') && !firstLine.includes(',') ? ';' : ','
    const parsedHeaders = parseCsvLine(firstLine.replaceAll(detectedSeparator, ','))
    setFile(selected)
    setCsvText(text)
    setSeparator('Detectar automáticamente')
    setHeaders(parsedHeaders)
    setMapping(Object.fromEntries(parsedHeaders.map((header) => {
      const normalized = header.toLocaleLowerCase()
      const matched = contactFields.find((field) => normalized.includes(field.toLocaleLowerCase()) || (normalized.includes('email') && field === 'Correo electrónico') || (normalized.includes('phone') && field === 'Teléfono'))
      return [header, matched ?? 'No importar']
    })))
  }

  const importContacts = () => {
    const dataLines = lines.slice(hasHeader ? 1 : 0)
    const rows = dataLines.map((line) => {
      const values = parseCsvLine(line)
      return Object.fromEntries(headers.map((header, index) => [mapping[header] || header, values[index] ?? '']).filter(([field]) => field !== 'No importar'))
    })
    try {
      const current = JSON.parse(localStorage.getItem('flowlu-imported-contacts') ?? '[]') as Record<string, string>[]
      const next = duplicateAction === 'Omitir duplicados' ? [...current, ...rows.filter((row) => !current.some((item) => item['Correo electrónico'] && item['Correo electrónico'] === row['Correo electrónico']))] : [...current, ...rows]
      localStorage.setItem('flowlu-imported-contacts', JSON.stringify(next))
    } catch { localStorage.setItem('flowlu-imported-contacts', JSON.stringify(rows)) }
    onNotify(`${rows.length} contactos importados`)
    onClose()
  }

  const next = () => setStep((current) => Math.min(4, current + 1))
  const previous = () => setStep((current) => Math.max(1, current - 1))

  return <><button className="contact-import-scrim" aria-label="Cerrar importación" onClick={onClose} /><aside className="contact-import-panel">
    <header><button aria-label="Cerrar" onClick={onClose}><X size={18} /></button><h2>Importar</h2></header>
    <div className="contact-import-content">
      <div className="contact-import-stepper">{['Ajustes', 'Mapeo de Campos', 'Control duplicados', 'Importar'].map((label, index) => <button key={label} className={`contact-import-step ${step === index + 1 ? 'current' : step > index + 1 ? 'complete' : ''}`} onClick={() => { if (index === 0 || file) setStep(index + 1) }}><span>{step > index + 1 ? '✓' : index + 1}</span><small>{label}</small></button>)}</div>
      {step === 1 && <div className="contact-import-form"><div className="contact-import-row"><label className="required">Seleccionar archivo a importar (solo CSV)</label><label className={`contact-file-picker ${file ? 'has-file' : ''}`}><FileText size={15} />{file?.name ?? 'Seleccionar archivo'}<input type="file" accept=".csv,text/csv" onChange={(event) => void selectFile(event.target.files?.[0])} /></label></div><div className="contact-import-row"><label htmlFor="contact-encoding">Codificación del archivo importado</label><select id="contact-encoding" value={encoding} onChange={(event) => setEncoding(event.target.value)}><option>Detectar automáticamente</option><option>UTF-8</option><option>Windows-1252</option></select></div><div className="contact-import-row"><label htmlFor="contact-separator">Separador de columnas en archivo</label><select id="contact-separator" value={separator} onChange={(event) => setSeparator(event.target.value)}><option>Detectar automáticamente</option><option>Coma (,)</option><option>Punto y coma (;)</option><option>Tabulación</option></select></div><label className="contact-import-header-check"><input type="checkbox" checked={hasHeader} onChange={(event) => setHasHeader(event.target.checked)} /> La primera línea contiene los nombres de las columnas.</label><div className="contact-import-row"><label htmlFor="contact-owner">Responsable (predeterminado)</label><select id="contact-owner" value={responsible} onChange={(event) => setResponsible(event.target.value)}><option>Eleyas</option></select></div><div className="contact-import-row"><label htmlFor="contact-name-format">Formato de nombre <small>(se utiliza para encontrar a la persona responsable)</small></label><select id="contact-name-format" value={nameFormat} onChange={(event) => setNameFormat(event.target.value)}><option>John Wick</option><option>Wick John</option><option>John, Wick</option></select></div><div className="contact-sample-file"><span>Archivo de ejemplo para importar</span><a href="data:text/csv;charset=utf-8,Nombre%2CApellido%2CCorreo%20electr%C3%B3nico%2CTel%C3%A9fono%0AAna%2CP%C3%A9rez%2Cana%40ejemplo.com%2C999111222" download="contacts-example.csv"><FileText size={30} /><span>contacts-example<br /><small>CSV</small></span></a></div></div>}
      {step === 2 && <div className="contact-import-mapping"><h3>Mapeo de Campos</h3>{!file ? <p>Selecciona primero el archivo CSV en Ajustes.</p> : <><p>Relaciona cada columna del archivo con un campo de contacto.</p>{headers.map((header) => <label key={header}><span>{header}</span><select value={mapping[header] ?? 'No importar'} onChange={(event) => setMapping((current) => ({ ...current, [header]: event.target.value }))}>{contactFields.map((field) => <option key={field}>{field}</option>)}</select></label>)}<div className="contact-import-preview">Vista previa: {Math.max(0, lines.length - (hasHeader ? 1 : 0))} registros</div></>}</div>}
      {step === 3 && <div className="contact-import-duplicates"><h3>Control duplicados</h3><p>Elige cómo gestionar los contactos que ya existen en el CRM.</p>{['Omitir duplicados', 'Actualizar los contactos existentes', 'Importar todos los contactos'].map((option) => <label key={option}><input type="radio" name="duplicate-action" checked={duplicateAction === option} onChange={() => setDuplicateAction(option)} />{option}</label>)}</div>}
      {step === 4 && <div className="contact-import-finish"><h3>Importar contactos</h3><p>Archivo: <b>{file?.name ?? 'No seleccionado'}</b></p><p>Registros que se procesarán: <b>{Math.max(0, lines.length - (hasHeader ? 1 : 0))}</b></p><p>Responsable predeterminado: <b>{responsible}</b></p><p>Control de duplicados: <b>{duplicateAction}</b></p></div>}
    </div>
    <footer>{step > 1 ? <button className="contact-import-back" onClick={previous}>Atrás</button> : <button className="contact-import-cancel" onClick={onClose}>Cancelar</button>}{step < 4 ? <button className="contact-import-next" disabled={step === 1 && !file} onClick={next}>Siguiente</button> : <button className="contact-import-next" disabled={!file} onClick={importContacts}>Importar</button>}</footer>
  </aside></>
}

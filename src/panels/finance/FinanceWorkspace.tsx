import { Fragment, useState } from 'react'
import { Activity, ArrowLeftRight, Banknote, BookOpenCheck, CalendarDays, Check, ChevronDown, ChevronRight, CircleDollarSign, Clock3, Download, FileText, Filter, Landmark, ListChecks, MoreVertical, Plus, Search, Settings, TrendingDown, Wallet } from 'lucide-react'
import finance from './content'
import './FinanceWorkspace.css'

const groups = [
  { heading: '', items: [['Flujo de caja', Activity], ['Pérdidas y Ganancias', TrendingDown], ['Balance', CircleDollarSign]] },
  { heading: 'Operaciones', items: [['Dinero', Wallet]] },
  { heading: 'Facturas y actas', items: [['Facturas', FileText], ['Facturas recurrentes', Clock3], ['Propuestas', BookOpenCheck]] },
  { heading: 'Planificación', items: [['Calendario de pagos', CalendarDays]] },
] as const

export default function FinanceWorkspace({ onNotify, onOpenReports }: { onNotify: (message: string) => void; onOpenReports?: () => void }) {
  const [section, setSection] = useState('Facturas')
  const [expanded, setExpanded] = useState<string[]>([])
  const [accountingOpen, setAccountingOpen] = useState(false)
  const [accountingPreviousSection, setAccountingPreviousSection] = useState('Facturas')
  const [businessLinesOpen, setBusinessLinesOpen] = useState(false)
  const [businessLinesPreviousSection, setBusinessLinesPreviousSection] = useState('Facturas')
  const [accountsOpen, setAccountsOpen] = useState(false)
  const [accountsPreviousSection, setAccountsPreviousSection] = useState('Facturas')
  const [financeSettingsOpen, setFinanceSettingsOpen] = useState(false)
  const [financeSettingsPreviousSection, setFinanceSettingsPreviousSection] = useState('Facturas')
  const toggle = (name: string) => setExpanded(current => current.includes(name) ? current.filter(item => item !== name) : [...current, name])
  const openAccounting = () => { setAccountingPreviousSection(section); setSection('Artículos de contabilidad'); setAccountingOpen(true) }
  const closeAccounting = () => { setAccountingOpen(false); setSection(accountingPreviousSection) }
  const openBusinessLines = () => { setBusinessLinesPreviousSection(section); setSection('Líneas de negocio'); setBusinessLinesOpen(true) }
  const closeBusinessLines = () => { setBusinessLinesOpen(false); setSection(businessLinesPreviousSection) }
  const openAccounts = () => { setAccountsPreviousSection(section); setSection('Cuentas y organizaciones'); setAccountsOpen(true) }
  const closeAccounts = () => { setAccountsOpen(false); setSection(accountsPreviousSection) }
  const openFinanceSettings = () => { setFinanceSettingsPreviousSection(section); setSection('Ajustes'); setFinanceSettingsOpen(true) }
  const closeFinanceSettings = () => { setFinanceSettingsOpen(false); setSection(financeSettingsPreviousSection) }

  return <div className="finance-workspace">
    <aside className="finance-sidepanel">
      <header><h1>Finanzas</h1></header>
      <nav className="finance-nav">
        {groups.map(group => <section key={group.heading || 'overview'}>
          {group.heading && <h2>{group.heading}</h2>}
          {group.items.map(([name, Icon]) => <div className="finance-nav-entry" key={name}>
            <button className={section === name ? 'active' : ''} onClick={() => setSection(name)}><Icon size={17}/><span>{name}</span>{name === 'Balance' && <small className="finance-new">NEW</small>}{['Facturas','Facturas recurrentes','Propuestas'].includes(name) && <span className="finance-nav-spacer"/>}{['Facturas','Facturas recurrentes','Propuestas'].includes(name) && <i role="button" aria-label={`Crear ${name.toLocaleLowerCase('es')}`} onClick={event => { event.stopPropagation(); toggle(name); setSection(name) }}><Plus size={16}/></i>}</button>
            {name === 'Facturas' && expanded.includes(name) && <div className="finance-subnav"><button onClick={() => onNotify('Crear factura')}>Crear factura</button><button onClick={() => onNotify('Plantillas de facturas')}>Plantillas</button></div>}
            {name === 'Facturas recurrentes' && expanded.includes(name) && <div className="finance-subnav"><button onClick={() => onNotify('Crear factura recurrente')}>Crear factura recurrente</button></div>}
            {name === 'Propuestas' && expanded.includes(name) && <div className="finance-subnav"><button onClick={() => onNotify('Crear propuesta')}>Crear propuesta</button></div>}
          </div>)}
        </section>)}
      </nav>
      <footer>{[['Artículos de contabilidad', ListChecks], ['Líneas de negocio', Banknote], ['Cuentas y organizaciones', Landmark], ['Ajustes', Settings]].map(([name, Icon]) => <button key={name as string} onClick={() => name === 'Artículos de contabilidad' ? openAccounting() : name === 'Líneas de negocio' ? openBusinessLines() : name === 'Cuentas y organizaciones' ? openAccounts() : openFinanceSettings()}><Icon size={17}/><span>{name as string}</span><ChevronRight size={15}/></button>)}</footer>
    </aside>
    <main className="finance-main">
      {section === 'Flujo de caja' || section === 'Balance' ? <FlowCashView key={section} onNotify={onNotify} onOpenReports={onOpenReports} onOpenAccounting={openAccounting} initialTab="Flujo de caja"/> : section === 'Facturas' ? <InvoicesWorkspace onNotify={onNotify}/> : section === 'Facturas recurrentes' ? <RecurringInvoicesWorkspace onNotify={onNotify}/> : section === 'Propuestas' ? <ProposalsWorkspace onNotify={onNotify}/> : section === 'Pérdidas y Ganancias' ? <FlowCashView key={section} onNotify={onNotify} onOpenReports={onOpenReports} onOpenAccounting={openAccounting} initialTab="Pérdidas y Ganancias"/> : section === 'Dinero' ? <MoneyView onNotify={onNotify}/> : ['Artículos de contabilidad','Líneas de negocio','Cuentas y organizaciones','Ajustes'].includes(section) ? null : <><header><h2>{section}</h2></header><div className="finance-summary"><p>{finance.description}</p><div>{finance.stats.map(([label,value])=><article key={label}><span>{label}</span><strong>{value}</strong></article>)}</div>{finance.items.map(([title,detail])=><button key={title} onClick={() => onNotify(title)}><span>{title}</span><small>{detail}</small></button>)}</div></>}
    </main>
    {accountingOpen&&<AccountingItemsPanel onClose={closeAccounting}/>}
    {businessLinesOpen&&<BusinessLinesPanel onClose={closeBusinessLines}/>}
    {accountsOpen&&<AccountsOrganizationsPanel onClose={closeAccounts}/>}
    {financeSettingsOpen&&<FinanceSettingsPanel onClose={closeFinanceSettings} onSave={()=>onNotify('Ajustes de Finanzas guardados')}/>}
  </div>
}

const moneyEntries = [
  {date:'12.31.2024',amount:10000,client:'Bridge to Learning',category:'Construcción residencial',relation:'Construcción de casas personalizadas'},
  {date:'12.22.2024',amount:10000,client:'',category:'Diseño de interiores',relation:''},
  {date:'12.21.2024',amount:20000,client:'Bridge to Learning',category:'Construcción residencial',relation:'Construcción de casas personalizadas'},
  {date:'12.14.2024',amount:-20000,client:'Bridge to Learning',category:'Salario',relation:'Construcción de casas personalizadas'},
  {date:'12.06.2024',amount:15000,client:'Bridge to Learning',category:'Construcción residencial',relation:'Construcción de casas personalizadas'},
  {date:'01.26.2024',amount:-20000,client:'Bridge to Learning',category:'Materiales',relation:'Construcción de casas personalizadas'},
  {date:'01.24.2024',amount:10000,client:'Bridge to Learning',category:'Construcción residencial',relation:'Construcción de casas personalizadas'},
  {date:'01.19.2024',amount:40000,client:'',category:'Diseño de interiores',relation:'Factura #INV000001 - 11.29.2026'},
  {date:'01.06.2024',amount:15000,client:'Bridge to Learning',category:'Construcción residencial',relation:'Construcción de casas personalizadas'},
]

function MoneyView({onNotify}:{onNotify:(message:string)=>void}) {
  const [query,setQuery]=useState('')
  const [balancesVisible,setBalancesVisible]=useState(true)
  const rows=moneyEntries.filter(row=>`${row.date} ${row.client} ${row.category} ${row.relation}`.toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es')))
  const filters=['Tipo','Cliente','Proyecto','Oportunidad','Contrato','Organización','Responsable','Origen']
  return <div className="money-view">
    <header className="money-heading"><h2>Dinero</h2><div><button onClick={()=>onNotify('Crear pago')}><Plus size={15}/>Pago</button><button onClick={()=>onNotify('Crear gasto')}>- Gastos</button><button onClick={()=>onNotify('Crear transferencia')}><ArrowLeftRight size={16}/>Transferencia</button><button className="money-icon-action" aria-label="Configuración" onClick={()=>onNotify('Configuración de dinero')}><Settings size={18}/></button><button className="money-icon-action" aria-label="Más opciones" onClick={()=>onNotify('Más opciones de dinero')}><MoreVertical size={18}/></button></div></header>
    <div className="money-accounts">{[['Bank Account','80,000.00'],['Cash','0.00']].map(([name,balance])=><article key={name}><span>{name}</span><strong>{balancesVisible?balance:'••••••'}</strong><small>Empresa de Arquitectura y Construcción</small></article>)}</div>
    <button className="money-balance-toggle" onClick={()=>setBalancesVisible(value=>!value)}>{balancesVisible?'Ocultar':'Mostrar'} saldos de cuenta</button>
    <div className="money-filters"><label className="money-search"><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Buscar"/><Search size={15}/></label><button className="money-default-filter" onClick={()=>onNotify('Filtros de dinero')}><Filter size={16}/>Defecto ×</button>{filters.map(item=><button key={item} onClick={()=>onNotify(`Filtrar por ${item.toLocaleLowerCase('es')}`)}>{item}</button>)}<button className="money-add-filter" aria-label="Añadir filtro" onClick={()=>onNotify('Añadir filtro')}><Plus size={20}/></button><span/><button aria-label="Descargar" onClick={()=>onNotify('Descargar movimientos')}><Download size={17}/></button><button aria-label="Cambiar orden" onClick={()=>onNotify('Ordenar movimientos')}><ArrowLeftRight size={16}/></button><button aria-label="Configuración de tabla" onClick={()=>onNotify('Configurar tabla')}><Settings size={17}/></button></div>
    <div className="money-table-wrap"><table><thead><tr><th><input type="checkbox" aria-label="Seleccionar todos"/></th><th>Fecha <ChevronDown size={12}/></th><th>Estado</th><th>Monto <ChevronDown size={12}/></th><th>Cliente</th><th>Organización <ChevronDown size={12}/></th><th>Categoría</th><th>Relaciones</th><th>Responsable</th></tr></thead><tbody>{rows.map((row,index)=><tr key={`${row.date}-${index}`}><td><input type="checkbox" aria-label={`Seleccionar movimiento ${row.date}`}/></td><td>{row.date}</td><td className="money-status"><Check size={17}/></td><td className={row.amount<0?'money-negative':'money-positive'}>{row.amount>0?'+ ':''}{row.amount.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</td><td>{row.client}</td><td>Empresa de Arquitectura y Construcción</td><td title={row.category}>- {row.category}</td><td title={row.relation}>{row.relation}</td><td><span className="money-owner"><b>1</b>1701669831@user.demo</span></td></tr>)}</tbody><tfoot><tr><td colSpan={9}>Mostrando desde {rows.length?`1 hasta ${rows.length} - En total ${rows.length}`:'0 hasta 0 - En total 0'} resultados</td></tr></tfoot></table></div>
    <button className="money-summary-toggle" onClick={()=>onNotify('Resumen: Admisión, Gastos, Saldo')}>Mostrar resumen: Admisión, Gastos, Saldo</button>
  </div>
}

type InvoiceRow = { number:string; date:string; client:string; amount:number; status:string; sent:boolean; project:string }
const initialInvoices:InvoiceRow[] = [
  {number:'INV000005',date:'11.29.2026',client:'Bridge to Learning',amount:13800,status:'Venció',sent:false,project:'Construcción de casa'},
  {number:'INV000003',date:'11.29.2026',client:'Transformación 360',amount:113000,status:'Venció',sent:true,project:''},
  {number:'INV000002',date:'11.29.2026',client:'Bridge to Learning',amount:500,status:'Venció',sent:false,project:''},
  {number:'INV000001',date:'11.29.2026',client:'',amount:40000,status:'Pagado',sent:true,project:''},
]

function InvoicesWorkspace({onNotify}:{onNotify:(message:string)=>void}) {
  const [invoices,setInvoices]=useState(initialInvoices)
  const [search,setSearch]=useState('')
  const [creating,setCreating]=useState(false)
  const [summary,setSummary]=useState(false)
  const visible=invoices.filter(invoice=>`${invoice.number} ${invoice.client} ${invoice.status} ${invoice.project}`.toLocaleLowerCase('es').includes(search.toLocaleLowerCase('es')))
  const createInvoice=(client:string,total:number,date:string)=>{setInvoices(current=>[{number:`INV${String(Math.max(...current.map(item=>Number(item.number.slice(3))))+1).padStart(6,'0')}`,date,client,amount:total,status:'No pagado',sent:false,project:''},...current]);setCreating(false);onNotify('Factura creada')}
  return <div className="invoices-workspace">
    <header className="invoices-heading"><h2>Facturas</h2><div><button className="invoice-automation" onClick={()=>onNotify('Automatizaciones de facturas')}>Automatizaciones</button><button className="invoice-create-button" onClick={()=>setCreating(true)}>Crear <ChevronDown size={14}/></button><button className="invoice-settings-button" aria-label="Ajustes de facturas" onClick={()=>onNotify('Ajustes de facturas')}><Settings size={19}/></button></div></header>
    <div className="invoices-toolbar"><label><input value={search} onChange={event=>setSearch(event.target.value)} placeholder="Buscar"/><Search size={15}/></label><button className="invoice-default-filter" onClick={()=>onNotify('Filtros de facturas')}><Filter size={15}/>Defecto ×</button>{['Fecha','Cliente','Estado','Correo enviado','Fecha de pago','Organización','Gerente','Productos y servicios','Contrato','Pagar antes'].map(filter=><button key={filter} onClick={()=>onNotify(`Filtrar por ${filter.toLocaleLowerCase('es')}`)}>{filter}</button>)}<button className="invoice-add-filter" aria-label="Añadir filtro" onClick={()=>onNotify('Añadir filtro')}><Plus size={20}/></button><span/><button aria-label="Descargar facturas" onClick={()=>onNotify('Descargar facturas')}><Download size={17}/></button><button aria-label="Ordenar facturas" onClick={()=>onNotify('Ordenar facturas')}><ArrowLeftRight size={16}/></button><button aria-label="Configurar tabla" onClick={()=>onNotify('Configurar tabla de facturas')}><Settings size={17}/></button></div>
    <div className="invoice-list-scroll"><table><thead><tr><th><input type="checkbox" aria-label="Seleccionar todas las facturas"/></th><th>Nº <ChevronDown size={11}/></th><th>Fecha <ChevronDown size={11}/></th><th>Cliente <ChevronDown size={11}/></th><th>Monto de la factura</th><th>Estado <ChevronDown size={11}/></th><th>Correo enviado</th><th>Organización</th><th>Gerente</th><th>Proyecto</th><th>Oportunidad</th><th>Acción</th></tr></thead><tbody>{visible.map(invoice=><tr key={invoice.number}><td><input type="checkbox" aria-label={`Seleccionar ${invoice.number}`}/></td><td>{invoice.number}</td><td>{invoice.date}</td><td>{invoice.client}</td><td className="invoice-row-amount">{invoice.amount.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</td><td className={invoice.status==='Pagado'?'invoice-paid-status':'invoice-overdue-status'}>{invoice.status}</td><td className={invoice.sent?'invoice-sent-status':''}>{invoice.sent?'Enviado':'No enviado'}</td><td>Empresa de Arquitectura y Construcción</td><td><span className="invoice-manager"><i>?</i>No definido</span></td><td>{invoice.project}</td><td></td><td><button className="invoice-row-menu" aria-label={`Más acciones para ${invoice.number}`} onClick={()=>onNotify(`Acciones para ${invoice.number}`)}><MoreVertical size={17}/></button></td></tr>)}</tbody><tfoot><tr><td colSpan={12}>Mostrando desde {visible.length?`1 hasta ${visible.length} - En total ${visible.length}`:'0 hasta 0 - En total 0'} resultados</td></tr></tfoot></table></div>
    <button className="invoice-summary-toggle" onClick={()=>setSummary(value=>!value)}>{summary?'Ocultar':'Mostrar'} resumen: Monto de la factura</button>{summary&&<div className="invoice-summary-total">Total de facturas <strong>{visible.reduce((total,item)=>total+item.amount,0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</strong></div>}
    {creating&&<InvoiceCreatePanel onClose={()=>setCreating(false)} onSave={createInvoice}/>}
  </div>
}

function InvoiceCreatePanel({onClose,onSave}:{onClose:()=>void;onSave:(client:string,total:number,date:string)=>void}) {
  const [client,setClient]=useState('Bridge to Learning')
  const [date,setDate]=useState('12.03.2026')
  const [quantity,setQuantity]=useState(1)
  const [price,setPrice]=useState(0)
  const [note,setNote]=useState('')
  const [discount,setDiscount]=useState(false)
  const [tax,setTax]=useState(false)
  const total=quantity*price
  return <div className="invoice-create-overlay"><button className="invoice-create-scrim" aria-label="Cerrar formulario" onClick={onClose}/><form className="invoice-create-panel" onSubmit={event=>{event.preventDefault();onSave(client,total,date)}}><header><button type="button" aria-label="Cerrar" onClick={onClose}>×</button><h2>Crear factura</h2><span/></header><div className="invoice-create-scroll"><section className="invoice-create-fields">{[['Organización/Cuenta','Bank Account (UYU)'],['Pagador',client],['Responsable','Eleyas'],['Plantilla personalizada','Factura'],['Fecha de factura',date],['Pagar antes','01.02.2027'],['Número de pedido',''],['Proyecto','No definido'],['Contrato','No definido']].map(([label,value],index)=><label key={label}>{label}{index===1?<select value={client} onChange={event=>setClient(event.target.value)}><option>Bridge to Learning</option><option>Transformación 360</option><option>No definido</option></select>:index===4?<input value={date} onChange={event=>setDate(event.target.value)}/>:<input defaultValue={value} placeholder={value||label}/>}</label>)}</section><div className="invoice-create-options"><select aria-label="Precio de venta"><option>Precio de venta</option><option>Precio estándar</option></select>{[['Descuento',discount,setDiscount],['Impuestos',tax,setTax],['Gastos de envío',false,()=>{}],['Ajustes',false,()=>{}]].map(([label,checked,setter])=><label key={String(label)}><input type="checkbox" checked={Boolean(checked)} onChange={(event)=>{if(typeof setter==='function')(setter as (value: boolean) => void)(event.target.checked)}}/>{String(label)}</label>)}</div><div className="invoice-line-head"><span>Nº Nombre</span><span>Cantidad</span><span>Precio</span><span>Monto</span></div><div className="invoice-line-item"><span className="invoice-product-input"><b>?</b><input placeholder="Productos y servicios"/><Search size={16}/></span><input type="number" min="1" value={quantity} onChange={event=>setQuantity(Number(event.target.value))}/><input type="number" min="0" step="0.01" value={price} onChange={event=>setPrice(Number(event.target.value))}/><strong>{total.toFixed(2)}</strong><textarea placeholder="Descripción"/></div><button type="button" className="invoice-add-line" onClick={()=>{setQuantity(quantity+1)}}>Agregar línea ?</button><div className="invoice-total-box"><span>Descuento: <a onClick={()=>setDiscount(value=>!value)}>Recalcular desde el importe objetivo</a></span><input type="number" min="0" placeholder="0"/><select><option>UYU</option><option>USD</option><option>PEN</option></select><b>{(total*(tax?1.18:1)).toFixed(2)}</b><strong>Total: <b>{(total*(tax?1.18:1)).toFixed(2)}</b></strong></div><label className="invoice-note-field">Nota<input value={note} onChange={event=>setNote(event.target.value)}/></label><label className="invoice-terms-field">Términos y condiciones<textarea defaultValue={'Términos y condiciones\n\nSi no se paga dentro de los 7 días, se aplicará un cargo por mora del 20% sobre el monto de la factura (los días se contarán a partir de la fecha de la factura).'}/></label><label className="invoice-terms-field">Notas del cliente<textarea defaultValue="Gracias por su negocio. Para preguntas sobre esta factura, por favor contacte a Jane Mitchell, +1 (042) 143-4756, jane@company.com."/></label><div className="invoice-sign-fields">{['Cargo del gerente','Nombre completo del gerente','Cargo del firmante adicional','Nombre completo del firmante adicional'].map(item=><label key={item}>{item}<input/></label>)}</div></div><footer><button type="submit">Guardar</button><button type="button" onClick={onClose}>Cancelar</button></footer></form></div>
}

function RecurringInvoicesWorkspace({onNotify}:{onNotify:(message:string)=>void}) {
  const create=()=>onNotify('Crear factura recurrente')
  return <div className="recurring-invoices-workspace"><header><h2>Facturas recurrentes</h2><div><button onClick={create}>Crear</button><button aria-label="Ajustes de facturas recurrentes" onClick={()=>onNotify('Ajustes de facturas recurrentes')}><Settings size={19}/></button></div></header><section><h3>Facturas recurrentes</h3><p>Automatiza tu facturación con facturas recurrentes. Configura el calendario una vez y CRM se encargará del resto — generando y enviando las facturas a tiempo, siempre.</p><span>Enlaces útiles:</span><ul><li><button onClick={create}>Crear Factura Recurrente</button></li></ul><button className="recurring-create-primary" onClick={create}>Crear factura recurrente</button></section></div>
}

const proposals=[
  {number:'000004',date:'11.29.2026',amount:38000,client:'Bridge to Learning',status:'Enviado',invoice:''},
  {number:'000003',date:'11.29.2026',amount:40000,client:'',status:'Se ha emitido una factura',invoice:'Factura №INV000001 de 11.29.2026'},
  {number:'000002',date:'11.29.2026',amount:282000,client:'Transformación 360',status:'Rechazado',invoice:''},
  {number:'000001',date:'11.29.2026',amount:500,client:'Bridge to Learning',status:'Aceptado',invoice:''},
]

function ProposalsWorkspace({onNotify}:{onNotify:(message:string)=>void}) {
  const [search,setSearch]=useState('')
  const [summary,setSummary]=useState(false)
  const rows=proposals.filter(item=>`${item.number} ${item.client} ${item.status} ${item.invoice}`.toLocaleLowerCase('es').includes(search.toLocaleLowerCase('es')))
  return <div className="proposals-workspace"><header><h2>Propuestas</h2><div><button onClick={()=>onNotify('Crear propuesta')}>Crear</button><button aria-label="Ajustes de propuestas" onClick={()=>onNotify('Ajustes de propuestas')}><Settings size={19}/></button></div></header><div className="proposals-toolbar"><label><input value={search} onChange={event=>setSearch(event.target.value)} placeholder="Buscar"/><Search size={15}/></label><button className="proposals-default-filter" onClick={()=>onNotify('Filtros de propuestas')}><Filter size={15}/>Defecto　×</button>{['Estado','Organización','Responsable'].map(item=><button key={item} onClick={()=>onNotify(`Filtrar por ${item.toLocaleLowerCase('es')}`)}>{item}</button>)}<button className="proposals-add-filter" aria-label="Añadir filtro" onClick={()=>onNotify('Añadir filtro')}><Plus size={20}/></button><span/><button aria-label="Descargar propuestas" onClick={()=>onNotify('Descargar propuestas')}><Download size={17}/></button><button aria-label="Ordenar propuestas" onClick={()=>onNotify('Ordenar propuestas')}><ArrowLeftRight size={16}/></button><button aria-label="Configurar tabla" onClick={()=>onNotify('Configurar tabla de propuestas')}><Settings size={17}/></button></div><div className="proposals-table-scroll"><table><thead><tr><th><input type="checkbox" aria-label="Seleccionar todas las propuestas"/></th><th># <ChevronDown size={11}/></th><th>Fecha <ChevronDown size={11}/></th><th>Monto <ChevronDown size={11}/></th><th>Cliente <ChevronDown size={11}/></th><th>Estado <ChevronDown size={11}/></th><th>Organización <ChevronDown size={11}/></th><th>Responsable <ChevronDown size={11}/></th><th>Fecha de vencimiento</th><th>Factura</th><th>Acción</th></tr></thead><tbody>{rows.map(item=><tr key={item.number}><td><input type="checkbox" aria-label={`Seleccionar propuesta ${item.number}`}/></td><td>{item.number}</td><td>{item.date}</td><td className="proposal-amount">{item.amount.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</td><td>{item.client}</td><td className={`proposal-status ${item.status==='Rechazado'?'rejected':item.status==='Aceptado'?'accepted':item.status.startsWith('Se ha')?'issued':''}`}>{item.status}</td><td>Empresa de Arquitectura y Construcción</td><td><span className="proposal-owner"><b>1</b>1701669831@user.demo</span></td><td>11.29.2026</td><td>{item.invoice}</td><td><button aria-label={`Acciones para propuesta ${item.number}`} onClick={()=>onNotify(`Acciones para propuesta ${item.number}`)}><MoreVertical size={17}/></button></td></tr>)}</tbody><tfoot><tr><td colSpan={11}>Mostrando desde {rows.length?`1 hasta ${rows.length} - En total ${rows.length}`:'0 hasta 0 - En total 0'} resultados</td></tr></tfoot></table></div><button className="proposals-summary-toggle" onClick={()=>setSummary(value=>!value)}>{summary?'Ocultar':'Mostrar'} resumen: Monto</button>{summary&&<div className="proposal-summary-total">Monto total <strong>{rows.reduce((sum,item)=>sum+item.amount,0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</strong></div>}</div>
}

function BusinessLinesPanel({onClose}:{onClose:()=>void}) {
  const [query,setQuery]=useState('')
  const [lines,setLines]=useState<{name:string;active:boolean}[]>([])
  const [adding,setAdding]=useState(false)
  const visible=lines.filter(line=>line.name.toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es')))
  return <div className="business-lines-overlay"><button className="business-lines-scrim" aria-label="Cerrar líneas de negocio" onClick={onClose}/><section className="business-lines-panel"><header><button aria-label="Cerrar" onClick={onClose}>×</button><h2>Líneas de negocio</h2></header><div className="business-lines-content"><button className="business-line-add" onClick={()=>setAdding(true)}>Añadir</button><div className="business-lines-tools"><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Buscar"/><span/><button aria-label="Ordenar"><ArrowLeftRight size={16}/></button><button aria-label="Configurar columnas"><Settings size={17}/></button></div><div className="business-lines-table"><table><thead><tr><th><input type="checkbox" aria-label="Seleccionar todas"/></th><th>Nombre <ChevronDown size={12}/></th><th>Activo <ChevronDown size={12}/></th></tr></thead><tbody>{visible.length?visible.map((line,index)=><tr key={`${line.name}-${index}`}><td><input type="checkbox" aria-label={`Seleccionar ${line.name}`}/></td><td>{line.name}</td><td className="business-line-active">{line.active?'✓':''}</td></tr>):<tr><td colSpan={3} className="business-lines-empty">No se encontraron resultados</td></tr>}</tbody></table></div></div>{adding&&<div className="business-line-form-overlay"><button className="business-line-form-scrim" aria-label="Cerrar formulario" onClick={()=>setAdding(false)}/><form onSubmit={event=>{event.preventDefault();const form=new FormData(event.currentTarget);const name=String(form.get('name')||'').trim();if(name)setLines(current=>[...current,{name,active:form.has('active')}]);setAdding(false)}}><header><h3>Nueva línea de negocio</h3></header><label>Nombre<input name="name" autoFocus required/></label><label className="business-line-check"><input type="checkbox" name="active" defaultChecked/> Activo</label><footer><button type="submit">Guardar</button><button type="button" onClick={()=>setAdding(false)}>Cancelar</button></footer></form></div>}</section></div>
}

type FinanceAccount={name:string;type:string;currency:string;active:boolean}
type FinanceOrganization={name:string;active:boolean;accounts:FinanceAccount[]}
const initialOrganizations:FinanceOrganization[]=[{name:'Empresa de Arquitectura y Construcción',active:true,accounts:[{name:'Bank Account',type:'Cuenta en moneda extranjera',currency:'UYU',active:true},{name:'Cash',type:'Dinero',currency:'UYU',active:true}]}]

function AccountsOrganizationsPanel({onClose}:{onClose:()=>void}) {
  const [tab,setTab]=useState('Organizaciones')
  const [organizations,setOrganizations]=useState(initialOrganizations)
  const [form,setForm]=useState<'organization'|'account'|null>(null)
  const addOrganization=(organization:FinanceOrganization)=>{setOrganizations(items=>[...items,organization]);setForm(null)}
  const addAccount=(organizationName:string,account:FinanceAccount)=>{setOrganizations(items=>items.map(item=>item.name===organizationName?{...item,accounts:[...item.accounts,account]}:item));setForm(null)}
  return <div className="accounts-org-overlay"><button className="accounts-org-scrim" aria-label="Cerrar cuentas y organizaciones" onClick={onClose}/><section className="accounts-org-panel"><header><button aria-label="Cerrar" onClick={onClose}>×</button><h2>Cuentas y organizaciones</h2></header><nav><button className={tab==='Organizaciones'?'active':''} onClick={()=>setTab('Organizaciones')}>Organizaciones</button><button className={tab==='Grupos'?'active':''} onClick={()=>setTab('Grupos')}>Grupos</button></nav><div className="accounts-org-content">{tab==='Organizaciones'?<><div className="accounts-org-actions"><button onClick={()=>setForm('organization')}>Añadir organización</button><button onClick={()=>setForm('account')}>Añadir una cuenta</button></div><div className="accounts-org-table"><table><thead><tr><th>Nombre</th><th>Tipo</th><th>Moneda</th><th>Activo</th><th>Saldo inicial</th><th>Saldo inicial de PyG</th></tr></thead><tbody>{organizations.map((organization,index)=><Fragment key={`${organization.name}-${index}`}><tr className="accounts-org-name"><td>{organization.name} <b>★</b></td><td/><td/><td className="accounts-org-check">{organization.active?'✓':''}</td><td/><td/></tr>{organization.accounts.map((account,accountIndex)=><tr key={`${account.name}-${accountIndex}`}><td className="accounts-org-account">{account.name}</td><td>{account.type}</td><td>{account.currency}</td><td className="accounts-org-check">{account.active?'✓':''}</td><td>—</td><td>—</td></tr>)}</Fragment>)}</tbody></table></div></>:<div className="accounts-org-empty">No se encontraron grupos</div>}</div>{form==='organization'&&<OrganizationForm onCancel={()=>setForm(null)} onSave={addOrganization}/>}{form==='account'&&<AccountForm organizations={organizations} onCancel={()=>setForm(null)} onSave={addAccount}/>}</section></div>
}

function OrganizationForm({onCancel,onSave}:{onCancel:()=>void;onSave:(organization:FinanceOrganization)=>void}) {
  return <div className="accounts-form-overlay"><button className="accounts-form-scrim" aria-label="Cerrar formulario" onClick={onCancel}/><form className="organization-form" onSubmit={event=>{event.preventDefault();const data=new FormData(event.currentTarget);const name=String(data.get('name')||'').trim();if(name)onSave({name,active:data.has('active'),accounts:[]})}}><header><button type="button" aria-label="Cerrar" onClick={onCancel}>×</button><h3>Creación de una organización</h3><label><input type="checkbox" name="active" defaultChecked/> Activo</label></header><div className="accounts-form-scroll"><label className="form-full">Nombre de la organización <i>*</i><input name="name" autoFocus required/></label><label className="form-full">Nombre legal de la organización<input/><small>El nombre legal de la empresa se usa en plantillas, por ejemplo, Empresa S.A.</small></label><div className="accounts-form-grid"><label>Número de IVA de la empresa<input/></label><label>Control<input/></label><label>Número de registro comercial<input/></label><label>Fecha del número de registro empresarial<input/></label></div><h4>Domicilio legal</h4><label className="form-full">Dirección de facturación<textarea/></label><div className="accounts-form-grid"><label>Ciudad<input/></label><label>Región/Estado<input/></label><label>Índice<input/></label><label>País<select><option>Estados Unidos de América</option><option>Perú</option><option>Uruguay</option></select></label></div><h4>Contactos</h4><div className="accounts-form-grid"><label>Sitio web<input/></label><label>Correo electrónico<input type="email"/></label><label>Teléfono<input/></label><label>Agregar teléfono<input/></label><label>Teléfono móvil<input/></label><label>Fax<input/></label></div></div><footer><button type="submit">Guardar</button><button type="button" onClick={onCancel}>Cancelar</button></footer></form></div>
}

function AccountForm({organizations,onCancel,onSave}:{organizations:FinanceOrganization[];onCancel:()=>void;onSave:(organization:string,account:FinanceAccount)=>void}) {
  const [organization,setOrganization]=useState(organizations[0]?.name??'')
  return <div className="accounts-form-overlay"><button className="accounts-form-scrim" aria-label="Cerrar formulario" onClick={onCancel}/><form className="account-form" onSubmit={event=>{event.preventDefault();const data=new FormData(event.currentTarget);const name=String(data.get('name')||'').trim();if(name)onSave(organization,{name,type:String(data.get('type')),currency:String(data.get('currency')),active:true})}}><header><button type="button" aria-label="Cerrar" onClick={onCancel}>×</button><h3>Añadir una cuenta</h3></header><div className="accounts-form-scroll"><label className="form-full">Nombre <i>*</i><input name="name" autoFocus required/></label><div className="accounts-form-grid"><label>Tipo de cuenta<select name="type"><option>Dinero</option><option>Cuenta en moneda extranjera</option><option>Tarjeta bancaria</option></select></label><label>Moneda<select name="currency"><option>Pesos, UYU,</option><option>USD</option><option>PEN</option><option>EUR</option></select></label></div><label className="form-full">Organización<select value={organization} onChange={event=>setOrganization(event.target.value)}>{organizations.map(item=><option key={item.name}>{item.name}</option>)}</select></label><label className="form-full">Grupo de cuentas<select><option>Do not group</option><option>Operaciones</option></select></label><div className="account-form-checks"><label><input type="checkbox"/> Arreglar el saldo de la cuenta　ⓘ</label><label><input type="checkbox"/> Registrar saldo de PyG　ⓘ</label><label><input type="checkbox"/> No incluir en el saldo total　ⓘ</label></div><div className="account-form-empty">No hay roles activos para este módulo</div><section className="account-users"><h4>Usuarios</h4><div>Seleccionar usuarios para configurar el acceso personal</div><button type="button">Añadir usuario</button></section></div><footer><button type="submit">Guardar</button><button type="button" onClick={onCancel}>Cancelar</button></footer></form></div>
}

const invoiceSettingOptions=[
  ['Cada usuario tiene acceso a todas las facturas emitidas','Los usuarios con el nivel de acceso “Empleado” pueden ver todas las facturas emitidas, no solo aquellas a las que tienen acceso.',true],
  ['Cada usuario puede actualizar el destinatario de la factura','Cuando está activado, los usuarios con nivel de acceso “Empleado” pueden reasignar cualquier factura a sí mismos o a otros.',false],
  ['Cada usuario puede registrar los pagos de las facturas','Los usuarios con el nivel de acceso “Empleado”, no solo los administradores del módulo “Finanzas”, pueden realizar pagos manuales en una factura (crear un recibo).',false],
  ['Utilizar la aprobación de facturas','Evitar que los usuarios con derechos de acceso de “Empleado” envíen facturas a los clientes hasta que sean aprobadas por la persona responsable.',false],
  ['Deshabilitar la edición de facturas aprobadas, pagadas y enviadas','Desactiva la capacidad de editar facturas que han sido aprobadas, pagadas, enviadas al cliente o marcadas como enviadas.',true],
  ['Selección de productos y servicios únicamente del catálogo','Al generar documentos, puede seleccionar productos o servicios solo del catálogo.',false],
  ['Envíe un correo electrónico de agradecimiento al cliente cuando pague su factura.','Cuando el estado de una factura cambie a «Pagada», el cliente recibirá un correo electrónico de «Gracias por el pago».',false],
  ['Cada usuario puede ver todas las propuestas (cotizaciones)','Si está activada, los usuarios con nivel de acceso “Empleado” pueden ver todas las propuestas. Si se desactiva, solo podrán acceder a las propuestas asignadas.',true],
  ['Impedir la edición de las propuestas enviadas','Desactiva la capacidad de editar propuestas que se han enviado al cliente o marcado como enviadas.',true],
  ['Impedir que se modifiquen las propuestas una vez convertidas en facturas','Cuando está activada, los usuarios no pueden editar propuestas que se han convertido en facturas.',true],
  ['Permitir la introducción manual de números de factura','',false],
  ['Permitir la introducción manual de números de presupuesto','',false],
  ['Ocultar el pie de página en las páginas públicas de facturas y presupuestos','La inscripción “Generado” quedará oculta en la página de factura, acto y propuesta.',false],
  ['Utilice facturas recurrentes','Permite emitir automáticamente facturas al cliente según una plantilla especificada y en un intervalo de tiempo especificado.',true],
  ['Permitir que los empleados creen facturas recurrentes','Los usuarios con nivel de acceso “Empleado” pueden crear facturas recurrentes. Si está deshabilitado, solo los administradores del módulo “Finanzas” tienen este acceso.',true],
  ['Mostrar los saldos de cuentas individuales en la sección Dinero','La sección Dinero muestra el saldo de todas las cuentas individuales. Sin esta configuración, solo se muestran las cuentas de la organización.',true],
] as const

function FinanceSettingsPanel({onClose,onSave}:{onClose:()=>void;onSave:()=>void}) {
  const [moduleTab,setModuleTab]=useState('Ajustes básicos')
  const [subTab,setSubTab]=useState('Ajustes')
  const [values,setValues]=useState<Record<number,boolean>>(()=>Object.fromEntries(invoiceSettingOptions.map((option,index)=>[index,option[2]])))
  const moduleTabs=['Ajustes básicos','Artículos de contabilidad','Línea de negocio','Métodos y formas de pago','Cuentas y organizaciones','Tipos de cambio','Descripción']
  return <div className="finance-settings-overlay"><button className="finance-settings-scrim" aria-label="Cerrar ajustes" onClick={onClose}/><section className="finance-settings-panel"><header><button aria-label="Cerrar" onClick={onClose}>×</button><h2>Finanzas Configuración del módulo</h2></header><nav className="finance-settings-module-tabs">{moduleTabs.map(item=><button key={item} className={moduleTab===item?'active':''} onClick={()=>setModuleTab(item)}>{item}</button>)}</nav>{moduleTab==='Ajustes básicos'?<><nav className="finance-settings-subtabs">{['Ajustes','Roles y permisos','Configuración de acceso de usuarios'].map(item=><button key={item} className={subTab===item?'active':''} onClick={()=>setSubTab(item)}>{item}</button>)}</nav>{subTab==='Ajustes'?<div className="finance-settings-content">{invoiceSettingOptions.map(([label,description],index)=><label className="finance-setting-option" key={label}><input type="checkbox" checked={values[index]??false} onChange={event=>setValues(current=>({...current,[index]:event.target.checked}))}/><span><b>{label}</b>{description&&<small>{description}</small>}</span></label>)}<button className="finance-settings-save" onClick={onSave}>Guardar</button></div>:<FinanceBasicSubtab tab={subTab}/>}</>:<FinanceSettingsContent tab={moduleTab}/>}</section></div>
}

function FinanceBasicSubtab({tab}:{tab:string}) {
  return tab==='Roles y permisos'?<div className="finance-settings-content"><div className="finance-access-table"><div><b>Rol</b><b>Acceso al módulo</b><b>Permisos</b></div><div><span>Administrador</span><span>Finanzas</span><select defaultValue="Acceso completo"><option>Acceso completo</option><option>Acceso limitado</option></select></div><div><span>Empleado</span><span>Finanzas</span><select defaultValue="Personalizado"><option>Personalizado</option><option>Acceso completo</option></select></div></div><button className="finance-settings-save">Guardar</button></div>:<div className="finance-settings-content"><label className="finance-access-search"><input placeholder="Buscar"/><Search size={16}/></label><div className="finance-access-table"><div><b>Nombre</b><b>Correo electrónico</b><b>Grupo de usuarios</b><b>Permisos</b></div><div><span className="finance-access-person"><i>E</i><span>Eleyas<small>gerente general (Compañía)</small></span></span><span>gonzalesjenhua@gmail.com</span><span></span><select defaultValue="Administrador"><option>Administrador</option><option>Empleado</option></select><small>Defecto: Empleado</small></div></div></div>
}

function FinanceSettingsContent({tab}:{tab:string}) {
  const [subtab,setSubtab]=useState('Métodos de pago de facturas')
  const [accountTab,setAccountTab]=useState('Organizaciones')
  const [search,setSearch]=useState('')
  if(tab==='Artículos de contabilidad')return <div className="finance-settings-content finance-settings-accounting"><div className="finance-settings-category"><header><h3>Ingresos</h3><button><Plus size={15}/></button><span/><button>Importar desde CSV</button></header><SettingsCategoryTable items={initialIncomeCategories}/></div><div className="finance-settings-category"><header><h3>Gastos</h3><button><Plus size={15}/></button></header><SettingsCategoryTable items={initialExpenseCategories}/></div></div>
  if(tab==='Línea de negocio')return <div className="finance-settings-content finance-settings-lines"><button className="finance-settings-save">Añadir</button><input value={search} onChange={event=>setSearch(event.target.value)} placeholder="Buscar"/><div className="finance-settings-simple-table"><div><b>Nombre</b><b>Activo</b></div><p>{search?'No se encontraron resultados':'No se encontraron resultados'}</p></div></div>
  if(tab==='Métodos y formas de pago')return <div className="finance-settings-content finance-settings-payment"><nav>{['Métodos de pago de facturas','Formularios de impresión','Propuestas'].map(item=><button key={item} className={subtab===item?'active':''} onClick={()=>setSubtab(item)}>{item}</button>)}</nav><button className="finance-settings-save">Añadir</button><label className="finance-access-search"><input placeholder="Buscar"/><Search size={16}/></label><div className="finance-settings-simple-table"><div><b>Nombre</b><b>Publicado</b><b>Tipo</b><b>Organización</b>{subtab==='Métodos de pago de facturas'&&<b>Actas</b>}</div>{(subtab==='Métodos de pago de facturas'?[['PayPal','✓','Empresa y contacto','1','0']]:subtab==='Formularios de impresión'?[['Factura','✓','Empresa y contacto','Empresa de Arquitectura y Construcción'],['Invoice Template (International)','✓','Empresa y contacto','Empresa de Arquitectura y Construcción'],['Invoice (Germany)','×','Empresa y contacto','Empresa de Arquitectura y Construcción']]:[['Estimación de costos','✓','Empresa de Arquitectura y Construcción'],['Estimate','✓','Empresa de Arquitectura y Construcción']]).map(row=><div key={row[0]}>{row.map((cell,index)=><span key={`${row[0]}-${index}`}>{cell}</span>)}</div>)}</div></div>
  if(tab==='Cuentas y organizaciones')return <div className="finance-settings-content finance-settings-accounts"><nav>{['Organizaciones','Grupos'].map(item=><button key={item} className={accountTab===item?'active':''} onClick={()=>setAccountTab(item)}>{item}</button>)}</nav><div className="finance-settings-account-actions"><button>Añadir organización</button><button>Añadir una cuenta</button>{accountTab==='Grupos'&&<button>Añadir grupo</button>}</div><div className="finance-settings-simple-table"><div><b>Nombre</b><b>Tipo</b><b>Moneda</b><b>Activo</b><b>Saldo inicial</b><b>Saldo inicial de PyG</b></div><div><strong>Empresa de Arquitectura y Construcción　⭐</strong><span></span><span></span><span>✓</span><span></span><span></span></div>{initialOrganizations[0].accounts.map(item=><div key={item.name}><span className="finance-settings-indent">{item.name}</span><span>{item.type}</span><span>{item.currency}</span><span>✓</span><span></span><span></span></div>)}</div></div>
  if(tab==='Tipos de cambio')return <div className="finance-settings-content finance-settings-rates">Esta sección muestra los tipos de cambio de las cuentas de la organización en relación con la moneda principal de la cuenta.</div>
  return <div className="finance-settings-content finance-settings-description"><div className="finance-description-preview"><button>‹</button><div className="finance-description-art"><strong>Dynamics of account balances</strong><div><i/><i/><i/></div></div><button>›</button></div><div className="finance-description-thumbs"><span/><span/></div><h3>Finanzas</h3><p>Administra las finanzas de tu empresa con facilidad, ya sea que manejes una o varias entidades legales. Este módulo te ayuda a emitir facturas, crear propuestas y realizar un seguimiento preciso de ingresos y gastos, permitiéndote tomar decisiones financieras basadas en datos.</p><h4>Características:</h4><ul><li>Recuperación automatizada de datos financieros mediante integraciones bancarias</li><li>Generación de facturas y propuestas</li><li>Entrada manual para transacciones como operaciones en efectivo</li><li>Categorización automática de transacciones para la contabilidad</li><li>Informes integrales sobre flujo de efectivo y resultados (pérdidas/ganancias)</li></ul><a>Guía de Configuración</a></div>
}

function SettingsCategoryTable({items}:{items:AccountingCategory[]}) {
  return <div className="finance-settings-simple-table"><div><span/><b>Nombre</b><b>Activo</b><b>Tipo de actividad</b><b>Tipo</b><b>Descripción</b></div>{items.map((item,index)=><div key={`${item.name}-${index}`}><span>□</span><span className={item.parent?'finance-settings-indent':''}>{item.name}</span><span className="finance-settings-blue">✓</span><span>{item.activity}</span><span>{item.type}</span><span>{item.locked?'♙':''}</span></div>)}</div>
}

type AccountingCategory={name:string;active:boolean;activity:string;type:string;description?:string;parent?:string;locked?:boolean}
const initialIncomeCategories:AccountingCategory[]=[
  {name:'Servicios',active:true,activity:'Sala de operaciones',type:'Ingresos'},
  {name:'Diseño de interiores',active:true,activity:'',type:'',parent:'Servicios'},
  {name:'Construcción residencial',active:true,activity:'',type:'',parent:'Servicios'},
  {name:'Construcción comercial',active:true,activity:'',type:'',parent:'Servicios'},
  {name:'Consultoría',active:true,activity:'',type:'',parent:'Servicios'},
  {name:'No asignado',active:true,activity:'Sala de operaciones',type:'Ingresos',locked:true},
  {name:'Transferencia entre cuentas (ingresos)',active:true,activity:'Financiero',type:'No tener en cuenta',locked:true},
]
const initialExpenseCategories:AccountingCategory[]=[
  {name:'Materiales',active:true,activity:'Sala de operaciones',type:'Producción'},
  {name:'Entrega',active:true,activity:'Sala de operaciones',type:'Producción'},
  {name:'Trabajos de contrato',active:true,activity:'Sala de operaciones',type:'Producción'},
  {name:'Viajes de negocios',active:true,activity:'Sala de operaciones',type:'Comercial'},
  {name:'Publicidad',active:true,activity:'Sala de operaciones',type:'Comercial'},
  {name:'Salario',active:true,activity:'Sala de operaciones',type:'Gestión'},
  {name:'Salario',active:true,activity:'',type:'',parent:'Salario'},
  {name:'Impuestos sobre la nómina',active:true,activity:'',type:'',parent:'Salario'},
  {name:'Oficina',active:true,activity:'Sala de operaciones',type:'Gestión'},
  {name:'Alquiler',active:true,activity:'',type:'',parent:'Oficina'},
  {name:'Internet y comunicación',active:true,activity:'',type:'',parent:'Oficina'},
  {name:'Equipo',active:true,activity:'',type:'',parent:'Oficina'},
  {name:'Otro',active:true,activity:'',type:'',parent:'Oficina'},
  {name:'Devoluciones a clientes',active:true,activity:'Sala de operaciones',type:'No tener en cuenta',locked:true},
  {name:'Transferencia entre cuentas (cancelación)',active:true,activity:'Financiero',type:'No tener en cuenta',locked:true},
  {name:'No asignado (cancelación)',active:true,activity:'Sala de operaciones',type:'Otros',locked:true},
  {name:'Cargos por servicios bancarios',active:true,activity:'Sala de operaciones',type:'Otros',locked:true},
]

function AccountingItemsPanel({onClose}:{onClose:()=>void}) {
  const [income,setIncome]=useState(initialIncomeCategories)
  const [expenses,setExpenses]=useState(initialExpenseCategories)
  const [creating,setCreating]=useState<'Ingresos'|'Gastos'|null>(null)
  const saveCategory=(category:AccountingCategory)=>{if(creating==='Ingresos')setIncome(rows=>[...rows,category]);else setExpenses(rows=>[...rows,category]);setCreating(null)}
  const renderTable=(items:AccountingCategory[])=><div className="accounting-table-wrap"><table><thead><tr><th><input type="checkbox" aria-label="Seleccionar todas las categorías"/></th><th>Nombre</th><th>Activo</th><th>Tipo de actividad</th><th>Tipo</th><th>Descripción</th><th/></tr></thead><tbody>{items.map((item,index)=><tr key={`${item.name}-${index}`}><td><input type="checkbox" aria-label={`Seleccionar ${item.name}`} disabled={item.locked}/></td><td className={item.parent?'accounting-child':''}>{item.name}</td><td className="accounting-active">{item.active?'✓':''}</td><td>{item.activity}</td><td>{item.type}</td><td>{item.description}</td><td>{item.locked&&<span className="accounting-lock" title="Categoría del sistema">♙</span>}</td></tr>)}</tbody></table></div>
  return <div className="accounting-overlay"><button className="accounting-scrim" aria-label="Cerrar artículos de contabilidad" onClick={onClose}/><section className="accounting-panel"><header><button aria-label="Cerrar" onClick={onClose}>×</button><h2>Artículos de contabilidad</h2></header><div className="accounting-panel-scroll"><section className="accounting-category-section"><div className="accounting-section-title"><h3>Ingresos</h3><button aria-label="Añadir categoría de ingresos" onClick={()=>setCreating('Ingresos')}><Plus size={15}/></button><span/><button className="accounting-import" onClick={()=>setCreating('Ingresos')}>Importar desde CSV</button></div>{renderTable(income)}</section><section className="accounting-category-section"><div className="accounting-section-title"><h3>Gastos</h3><button aria-label="Añadir categoría de gastos" onClick={()=>setCreating('Gastos')}><Plus size={15}/></button></div>{renderTable(expenses)}</section></div>{creating&&<AccountingCategoryForm initialType={creating} onCancel={()=>setCreating(null)} onSave={saveCategory}/>}</section></div>
}

function AccountingCategoryForm({initialType,onCancel,onSave}:{initialType:'Ingresos'|'Gastos';onCancel:()=>void;onSave:(category:AccountingCategory)=>void}) {
  const [name,setName]=useState('')
  const [description,setDescription]=useState('')
  const [type,setType]=useState(initialType)
  const [activity,setActivity]=useState('Actividades operacionales')
  const [categoryType,setCategoryType]=useState(initialType==='Ingresos'?'Ingresos':'Costos variables directos')
  const [parent,setParent]=useState('No')
  const types=type==='Ingresos'?['Ingresos','No tener en cuenta']:['Costos variables directos','Costos comerciales','Costos de gestión','Otros','No tener en cuenta']
  const parents=type==='Ingresos'?initialIncomeCategories.filter(item=>!item.parent&&!item.locked).map(item=>item.name):initialExpenseCategories.filter(item=>!item.parent&&!item.locked).map(item=>item.name)
  const changeType=(next:'Ingresos'|'Gastos')=>{setType(next);setCategoryType(next==='Ingresos'?'Ingresos':'Costos variables directos');setParent('No')}
  return <div className="accounting-category-overlay"><button className="accounting-category-scrim" aria-label="Cerrar nueva categoría" onClick={onCancel}/><form className="accounting-category-form" onSubmit={event=>{event.preventDefault();if(name.trim())onSave({name:name.trim(),active:true,activity:activity==='Actividades operacionales'?'Sala de operaciones':activity,type:categoryType,description,parent:parent==='No'?undefined:parent})}}><header><button type="button" aria-label="Cerrar" onClick={onCancel}>×</button><h2>Nueva categoría</h2></header><div className="accounting-form-content"><label>Nombre<input autoFocus value={name} onChange={event=>setName(event.target.value)} required/></label><label>Descripción<textarea value={description} onChange={event=>setDescription(event.target.value)}/></label><fieldset><legend>Tipo de elemento contable</legend><label><input type="radio" checked={type==='Ingresos'} onChange={()=>changeType('Ingresos')}/> Ingresos</label><label><input type="radio" checked={type==='Gastos'} onChange={()=>changeType('Gastos')}/> Gastos</label></fieldset><div className="accounting-form-selects"><label>Tipo de actividad<select value={activity} onChange={event=>setActivity(event.target.value)}><option>Actividades operacionales</option><option>Financiero</option><option>Inversión</option></select></label><label>Tipo<select value={categoryType} onChange={event=>setCategoryType(event.target.value)}>{types.map(item=><option key={item}>{item}</option>)}</select></label><label>Categoría padre<select value={parent} onChange={event=>setParent(event.target.value)}><option>No</option>{parents.map(item=><option key={item}>{item}</option>)}</select></label></div></div><footer><button type="submit">Guardar</button><button type="button" onClick={onCancel}>Cancelar</button></footer></form></div>
}

function InvoiceReport({onNotify,embedded=false}:{onNotify:(message:string)=>void;embedded?:boolean}) {
  const reports=['Todos los informes','Flujo de caja','Pérdidas y Ganancias','Facturas']
  const months=['04.2026','05.2026','06.2026','07.2026','08.2026','09.2026','10.2026','11.2026','12.2026']
  return <div className="invoice-report">
    {!embedded&&<header className="invoice-report-heading"><div><h2>Facturas</h2><nav>{reports.map(name=><button key={name} className={name==='Facturas'?'active':''} onClick={()=>onNotify(name)}>{name}</button>)}</nav></div><button className="invoice-report-action" onClick={()=>onNotify('Artículos de contabilidad')}>Artículos de contabilidad</button></header>}
    <div className="invoice-report-tools"><button className="invoice-filter" onClick={()=>onNotify('Filtros de facturas')}><Filter size={16}/></button><button className="invoice-add-filter" onClick={()=>onNotify('Añadir filtro')}><Plus size={20}/></button></div>
    <div className="invoice-metrics"><article><small>Pagadas / Emitidas, monto</small><strong><em>40,000</em> / 167,300</strong><i><b style={{width:'24%'}}/></i><footer><span>Conversión</span><span>23.91%</span></footer></article><article><small>Pagadas / Emitidas, cantidad</small><strong><em>1</em> / 4 uds.</strong><i><b style={{width:'25%'}}/></i><footer><span>Conversión</span><span>25%</span></footer></article><article className="invoice-overdue"><strong>127,300</strong><small>1-15 días</small><i><b style={{width:'100%'}}/></i><footer><span>Vencida</span><span>100%</span></footer></article><article><strong>—</strong><small>16-30 días</small><i><b style={{width:'0%'}}/></i><footer><span>Vencida</span><span>0%</span></footer></article><article><strong>—</strong><small>Más de 30 días</small><i><b style={{width:'0%'}}/></i><footer><span>Vencida</span><span>0%</span></footer></article></div>
    <section className="invoice-chart-card"><h3>Facturas</h3><div className="invoice-chart"><div className="invoice-chart-axis"><span>200K</span><span>160K</span><span>120K</span><span>80K</span><span>40K</span><span>0</span></div><div className="invoice-chart-plot"><div className="invoice-gridlines"><i/><i/><i/><i/><i/><i/></div><div className="invoice-bars">{months.map((month,index)=><div className="invoice-bar-group" key={month}><div className="invoice-bar-pair"><i className={index===7?'invoice-created big':'invoice-created'}/><i className={index===7?'invoice-paid medium':'invoice-paid'}/></div><small>{month}</small></div>)}</div></div></div><footer><span><i className="invoice-created"/>Creado</span><span><i className="invoice-paid"/>Pagado</span></footer></section>
    <div className="invoice-lower-grid"><section className="invoice-funnel-card"><h3>Embudo de facturas</h3><div className="invoice-funnel-layout"><div className="invoice-funnel">{[['Anulado 0','funnel-cancel'],['No pagado 3','funnel-unpaid'],['Parcialmente pagado 0','funnel-partial'],['Pagado en exceso 0','funnel-excess'],['Pagado 1','funnel-paid']].map(([label,color])=><div className={color} key={label}>{label}</div>)}</div><ul>{[['Anulado','0','#304e79'],['No pagado','127,300','#a252b4'],['Parcialmente pagado','0','#51a9ed'],['Pagado en exceso','0','#355fee'],['Pagado','40,000','#6db31d']].map(([label,value,color])=><li key={label}><i style={{backgroundColor:color}}/>{label}<span>{value}</span></li>)}</ul></div></section><section className="invoice-perf-card"><h3>Desempeño de los empleados</h3><table><thead><tr><th>Gerente</th><th>Porcentaje del importe total</th><th>Facturas pagadas</th></tr></thead><tbody><tr><td><i>?</i>No definido</td><td>100%</td><td>40,000</td></tr></tbody></table></section></div>
    <section className="invoice-managers-card"><h3>Por los gerentes</h3><table><thead><tr>{['Gerente','Facturas emitidas','Facturas pagadas','Conversión,','Facturas emitidas, uds.','Facturas pagadas, uds.','Conversión, uds.'].map(label=><th key={label}>{label}</th>)}</tr></thead><tbody><tr><td><i>?</i>No definido</td><td>167,300</td><td>40,000</td><td>24</td><td>4</td><td>1</td><td>25</td></tr></tbody></table></section>
  </div>
}

const flowRows: {name:string;kind:string;amount?:boolean;id?:string}[] = [
  { name: 'Saldo inicial de caja', kind: 'total', amount: true },
  { name: 'Sala de operaciones', kind: 'section' },
  { name: 'Ingresos', kind: 'expand', id: 'operating-income' },
  { name: 'Gastos', kind: 'expand', id: 'operating-expenses' },
  { name: 'Inversión', kind: 'section' },
  { name: 'Ingresos', kind: 'child' },
  { name: 'Gastos', kind: 'child' },
  { name: 'Financiero', kind: 'section' },
  { name: 'Ingresos', kind: 'child' },
  { name: 'Gastos', kind: 'child' },
  { name: 'Variación neta de caja', kind: 'total' },
  { name: 'Transferencia entre cuentas (ingresos)', kind: 'total' },
  { name: 'Transferencia entre cuentas (cancelación)', kind: 'total' },
  { name: 'Saldo al final del periodo contable', kind: 'total', amount: true },
]
const profitRows: {name:string;kind:string;amount?:boolean;id?:string}[] = [
  {name:'Ingresos',kind:'expand'}, {name:'Servicios',kind:'group'}, {name:'Diseño de interiores',kind:'child'}, {name:'Construcción residencial',kind:'child'}, {name:'Construcción comercial',kind:'child'}, {name:'Consultoría',kind:'child'}, {name:'No asignado',kind:'child'},
  {name:'Costos de los productos',kind:'group'}, {name:'Materiales',kind:'child'}, {name:'Entrega',kind:'child'}, {name:'Trabajos de contrato',kind:'child'}, {name:'Beneficio bruto',kind:'total'}, {name:'Margen de beneficio bruto',kind:'total'},
  {name:'Costos operativos',kind:'group'}, {name:'Gastos comerciales',kind:'group'}, {name:'Viajes de negocios',kind:'child'}, {name:'Publicidad',kind:'child'}, {name:'Gastos administrativos',kind:'group'}, {name:'Salario',kind:'expand'}, {name:'Oficina',kind:'expand'}, {name:'Beneficio operativo',kind:'total'}, {name:'Rentabilidad por OP',kind:'total'},
  {name:'Otros ingresos',kind:'group'}, {name:'Otros gastos',kind:'group'}, {name:'No asignado (cancelación)',kind:'child'}, {name:'Cargos por servicios bancarios',kind:'child'}, {name:'Beneficio (pérdida) antes de impuestos',kind:'total'}, {name:'Rentabilidad',kind:'total'}, {name:'Gastos antes de ingresos netos',kind:'group'}, {name:'Beneficio (pérdida) neto',kind:'total'}, {name:'Margen de beneficio neto',kind:'total'}, {name:'Gastos después del beneficio neto',kind:'group'}, {name:'Resultado financiero del periodo',kind:'total'}, {name:'Resultado financiero acumulado',kind:'total',amount:true},
]

function FlowCashView({onNotify,onOpenReports,onOpenAccounting,initialTab='Flujo de caja'}:{onNotify:(message:string)=>void;onOpenReports?:()=>void;onOpenAccounting?:()=>void;initialTab?:string}) {
  const [view,setView]=useState('Por categorías financieras')
  const [tab,setTab]=useState(initialTab)
  const [expanded,setExpanded]=useState<string[]>([])
  const months=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']
  const expandedRows: typeof flowRows=flowRows.flatMap(row=>row.kind==='expand'&&expanded.includes(row.id!)?[row,...(row.id==='operating-income'?['Servicios','Diseño de interiores','Construcción residencial','Construcción comercial','Consultoría','No asignado']:['Materiales','Entrega','Trabajos de contrato','Viajes de negocios','Publicidad','Salario','Oficina','Devoluciones a clientes','No asignado (cancelación)','Cargos por servicios bancarios']).map(name=>({name,kind:'child'}))]:[row])
  const isCashflow=tab==='Flujo de caja'
  const tableRows=isCashflow?expandedRows:profitRows
  return <div className={`flow-cash-view ${isCashflow?'cashflow-report':'profit-loss-report'}`}>
    <header className="flow-cash-heading"><div><h2>{isCashflow?'Flujo de fondos':tab}</h2><nav>{['Todos los informes','Flujo de caja','Pérdidas y Ganancias','Facturas'].map(item=><button className={tab===item?'active':''} key={item} onClick={()=>item==='Todos los informes'&&onOpenReports?onOpenReports():setTab(item)}>{item}</button>)}</nav></div><button className="flow-accounting" onClick={()=>onOpenAccounting?onOpenAccounting():onNotify('Artículos de contabilidad')}>Artículos de contabilidad</button></header>
    {tab==='Facturas' ? <InvoiceReport onNotify={onNotify} embedded/> : <>{isCashflow&&<nav className="flow-cash-views"><button className={view==='Por categorías financieras'?'active':''} onClick={()=>setView('Por categorías financieras')}>? Por categorías financieras</button><button className={view==='Actividades'?'active':''} onClick={()=>setView('Actividades')}>? Actividades</button></nav>}
    <div className="flow-cash-toolbar"><button className="flow-default-filter" onClick={()=>onNotify('Filtros del flujo de caja')}><Filter size={16}/> <span>Defecto ×</span></button>{['Organización','Fecha','Por período','Cuenta bancaria'].map(item=><button key={item} onClick={()=>onNotify(`Filtrar por ${item.toLocaleLowerCase('es')}`)}>{item}{item==='Fecha'&&<ChevronDown size={12}/>}</button>)}<button className="flow-filter-add" aria-label="Añadir filtro" onClick={()=>onNotify('Añadir filtro')}><Plus size={19}/></button><span/><button className="flow-icon-button" aria-label="Descargar" onClick={()=>onNotify('Descargar flujo de caja')}><Download size={17}/></button><button className="flow-icon-button" aria-label="Ajustes" onClick={()=>onNotify('Ajustes del flujo de caja')}><Settings size={18}/></button></div>
    <div className="flow-cash-table-scroll"><table className="flow-cash-table"><thead><tr><th>Artículo</th>{months.map(month=><th key={month}>{month} 2026</th>)}<th>Saldo</th></tr></thead><tbody>{tableRows.map((row,index)=><tr key={`${row.name}-${index}`} className={`flow-row-${row.kind}`}><td>{row.kind==='expand'&&<button aria-label={`${expanded.includes(row.id!)?'Contraer':'Expandir'} ${row.name}`} onClick={()=>{if(isCashflow&&row.id)setExpanded(current=>current.includes(row.id!)?current.filter(id=>id!==row.id):[...current,row.id!])}}>{isCashflow&&row.id&&expanded.includes(row.id)?'-':'+'}</button>}{row.name}</td>{months.map(month=><td key={month}>{row.amount?'80,000.00':'-'}</td>)}<td>{row.amount&&!isCashflow?'80,000.00':'-'}</td></tr>)}</tbody></table></div></>}
  </div>
}


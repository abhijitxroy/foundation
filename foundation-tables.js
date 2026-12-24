(() => {
"use strict";
const style = document.createElement("style");style.id="foundation-table-styles";style.textContent=".ft-wrap{--ft-ink:var(--ink,var(--text,#182536));--ft-muted:var(--muted,#526477);--ft-line:var(--line,#cad5e0);--ft-paper:var(--paper,var(--panel,#fff));--ft-field:var(--field,var(--bg,#f1f5f9));--ft-soft:var(--soft,var(--paper,var(--panel,#eaf0f6)));--ft-accent:var(--focus,var(--accent,#1d668a));margin:13px 0 18px;min-width:0;color:var(--ft-ink);font-size:13px}\n.ft-wrap [hidden]{display:none!important}\n.ft-wrap :is(button,input,select){font:inherit;color:inherit}\n.ft-wrap :is(button,input,select,summary,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--ft-accent) 68%,var(--ft-line));outline-offset:2px}\n.ft-wrap button,.ft-wrap input[type=\"search\"],.ft-wrap input[type=\"number\"],.ft-wrap select{min-height:30px;border:1px solid var(--ft-line);border-radius:5px;background:var(--ft-field);padding:4px 8px}\n.ft-wrap button{cursor:pointer}\n.ft-wrap button:not(:disabled):hover,.ft-wrap button[aria-expanded=\"true\"]{background:var(--ft-soft);color:var(--ft-accent)}\n.ft-wrap button:disabled{opacity:.48;cursor:default}\n.ft-wrap input[type=\"checkbox\"]{accent-color:var(--ft-accent)}\n.ft-wrap .ft-visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}\n.ft-toolbar,.ft-actions,.ft-footer,.ft-applied,.ft-pagination{display:flex;align-items:center;flex-wrap:wrap;gap:5px 7px}\n.ft-toolbar{justify-content:space-between;margin-bottom:7px}\n.ft-search-label{flex:1 1 175px;max-width:340px}\n.ft-wrap .ft-search{display:block;width:100%;min-width:0}\n.ft-panel{margin:0 0 7px;padding:8px 9px;border:1px solid var(--ft-line);border-radius:7px;background:var(--ft-paper)}\n.ft-settings,.ft-settings fieldset{border:0;margin:0;padding:0;min-width:0}\n.ft-settings legend,.ft-settings strong{font-weight:700;padding:0;margin-bottom:5px}\n.ft-settings>input,.ft-settings fieldset>input{margin-bottom:5px}\n.ft-settings-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}\n.ft-column-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:4px 8px;max-height:240px;overflow:auto;margin-top:6px}\n.ft-column-option{display:flex;justify-content:space-between;gap:5px;border:1px solid var(--ft-line);border-radius:4px;padding:2px 5px}\n.ft-option{display:flex;align-items:center;gap:4px;overflow-wrap:anywhere;min-width:0}\n.ft-option input{flex:none}\n.ft-filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,192px),1fr));gap:5px;margin-top:6px}\n.ft-filter-settings,.ft-facet{border:1px solid var(--ft-line);border-radius:5px;padding:4px 6px;min-width:0}\n.ft-filter-settings{margin-top:6px}\n.ft-wrap summary{cursor:pointer;color:var(--ft-accent);overflow-wrap:anywhere}\n.ft-values{padding-top:5px}\n.ft-values input[type=\"search\"]{display:block;width:100%;margin-bottom:5px}\n.ft-value-list{max-height:155px;overflow:auto;margin-top:5px}\n.ft-value-list .ft-option{padding:2px 0}\n.ft-value-list .ft-option>span{flex:1}\n.ft-value-list small,.ft-count,.ft-page-size,.ft-page-total{color:var(--ft-muted)}\n.ft-applied{margin:0 0 6px}\n.ft-applied button{border-radius:999px;padding:1px 7px;min-height:23px;font-size:11px;color:var(--ft-accent)}\n.ft-frame{width:100%;max-width:100%;overflow:auto;max-height:min(66vh,630px);border:1px solid var(--ft-line);border-radius:5px}\n.ft-frame .ft-table{margin:0;border:0;border-collapse:separate;border-spacing:0;table-layout:fixed;color:var(--ft-ink);font:inherit;min-width:100%;background:var(--ft-paper)}\n.ft-frame .ft-table th,.ft-frame .ft-table td{padding:7px 8px;border:0;border-inline-end:1px solid var(--ft-line);border-bottom:1px solid var(--ft-line);text-align:start;white-space:normal;overflow-wrap:anywhere;vertical-align:top}\n.ft-frame .ft-table :is(th,td):last-child{border-inline-end:0}\n.ft-frame .ft-table tr:last-child td{border-bottom:0}\n.ft-frame .ft-table th{position:sticky;top:0;z-index:3;background:var(--ft-field);color:var(--ft-ink)}\n.ft-frame .ft-table tbody tr:nth-child(even)>td{background:var(--ft-soft)}\n.ft-frame .ft-table .ft-pinned{position:sticky;left:var(--ft-pin,0px);z-index:2;background:var(--ft-paper);box-shadow:1px 0 0 var(--ft-line)}\n.ft-frame .ft-table th.ft-pinned{z-index:4;background:var(--ft-field)}\n.ft-frame .ft-table th.ft-drop{box-shadow:inset 3px 0 var(--ft-accent)}\n.ft-heading{display:flex;align-items:flex-start;gap:4px;min-width:0}\n.ft-heading .ft-sort,.ft-heading .ft-move{min-height:19px;padding:0;border:0;background:transparent;text-align:left}\n.ft-heading .ft-sort{font-weight:700;white-space:normal;overflow-wrap:anywhere;min-width:0}\n.ft-heading .ft-sort span,.ft-pin-mark{color:var(--ft-accent)}\n.ft-heading .ft-move{flex:none;color:var(--ft-muted);cursor:grab;touch-action:none}\n.ft-pin-mark{font-size:8px;margin-top:3px}\n.ft-resize{position:absolute;right:0;top:0;bottom:0;z-index:1;width:7px;cursor:col-resize;touch-action:none}\n.ft-resize:hover,.ft-resize:focus-visible{background:var(--ft-accent)}\n.ft-resize[aria-disabled=\"true\"]{pointer-events:none}\n.ft-footer{margin-top:6px;justify-content:flex-end}\n.ft-footer .ft-count{margin:0 auto 0 0}\n.ft-footer .ft-page-size{display:inline-flex;align-items:center;gap:4px}\n.ft-footer .ft-pagination{margin:0;padding:0}\n.ft-page-number input{width:49px;text-align:center}\n.ft-pagination button{padding:1px 7px;min-width:27px}\n.ft-empty,.ft-notice{margin:5px 0;color:var(--ft-muted)}\n.ft-notice:empty{display:none}\n@media(max-width:540px){.ft-toolbar,.ft-footer{justify-content:flex-start}.ft-search-label{max-width:none}.ft-footer .ft-count{width:100%}.ft-frame{max-height:60vh}}\n:root[data-foundation-guide] body{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,\"Segoe UI\",Helvetica,\"Apple Color Emoji\",Arial,sans-serif,\"Segoe UI Emoji\",\"Segoe UI Symbol\"}\n:root[data-foundation-guide] :is(button,input,select,textarea){font-family:inherit}\n";document.head.append(style);
const siteRoot="https://abhijitxroy.github.io/foundation/";
function packPdf(pages,canvasWidth,canvasHeight,pageWidth,pageHeight){
 const encoder=new TextEncoder(),parts=[],offsets=[0];
 let length=0;
 function append(value){
  const bytes=typeof value==="string"?encoder.encode(value):value;
  parts.push(bytes);length+=bytes.size??bytes.byteLength;
 }
 function object(id,value,stream){
  offsets[id]=length;
  append(id+" 0 obj\n"+value);
  if(stream!==undefined){append("\nstream\n");append(stream);append("\nendstream");}
  append("\nendobj\n");
 }
 append("%PDF-1.4\n");
 object(1,"<< /Type /Catalog /Pages 2 0 R >>");
 const kids=pages.map((_,index)=>3+index*3);
 object(2,"<< /Type /Pages /Count "+pages.length+" /Kids ["+kids.map(id=>id+" 0 R").join(" ")+"] >>");
 pages.forEach((image,index)=>{
  const id=kids[index];
  const command="q "+pageWidth+" 0 0 "+pageHeight+" 0 0 cm /Im0 Do Q";
  object(id,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+pageWidth+" "+pageHeight+
   "] /Resources << /XObject << /Im0 "+(id+2)+" 0 R >> >> /Contents "+(id+1)+" 0 R >>");
  object(id+1,"<< /Length "+command.length+" >>",command);
  object(id+2,"<< /Type /XObject /Subtype /Image /Width "+canvasWidth+" /Height "+canvasHeight+
   " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+image.size+" >>",image);
 });
 const xref=length;
 append("xref\n0 "+offsets.length+"\n0000000000 65535 f \n"+
  offsets.slice(1).map(offset=>String(offset).padStart(10,"0")+" 00000 n \n").join("")+
  "trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n");
 return new Blob(parts,{type:"application/pdf"});
}
async function renderSectionPdf(section,html){
 const template=document.createElement("template");
 template.innerHTML=html;
 const width=612,height=792,margin=42,scale=1.65;
 const canvas=document.createElement("canvas");
 canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
 const context=canvas.getContext("2d",{alpha:false});
 if(!context)throw new Error("PDF rendering is unavailable in this browser. You can still export HTML.");
 context.scale(canvas.width/width,canvas.height/height);
 const pages=[];
 let y;
 function beginPage(){
  context.fillStyle="#fff";context.fillRect(0,0,width,height);
  context.strokeStyle="#aec8d4";context.lineWidth=.7;context.beginPath();
  context.moveTo(margin,34);context.lineTo(width-margin,34);context.stroke();
  context.font="600 9px system-ui";context.fillStyle="#44677d";context.textAlign="left";
  context.fillText("FOUNDATION",margin,26);
  context.textAlign="right";context.fillText(String(pages.length+1),width-margin,height-21);
  context.textAlign="left";y=48;
 }
 async function savePage(){
  const image=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",.84));
  if(!image)throw new Error("The browser could not generate the PDF page.");
  pages.push(image);beginPage();
 }
 const widthOf=text=>context.measureText(text).width;
 function wrap(text,maxWidth){
  const result=[];
  for(const line of text.split("\n")){
   let buffered="";
   for(const part of line.split(/(\s+)/u)){
    if(!part)continue;
    const candidate=buffered+part;
    if(widthOf(candidate)<=maxWidth){buffered=candidate;continue;}
    if(buffered.trim())result.push(buffered.trimEnd());
    buffered="";
    if(!part.trim())continue;
    if(widthOf(part)<=maxWidth){buffered=part;continue;}
    const units=typeof Intl.Segmenter==="function"
     ?[...new Intl.Segmenter(undefined,{granularity:"grapheme"}).segment(part)].map(item=>item.segment)
     :Array.from(part);
    for(const unit of units){
     if(buffered&&widthOf(buffered+unit)>maxWidth){result.push(buffered);buffered="";}
     buffered+=unit;
    }
   }
   if(buffered||!line)result.push(buffered);
  }
  return result;
 }
 async function textBlock(text,options={}){
  const {size=11,bold=false,indent=0,color="#1c2c3b",mono=false,gap=4}=options;
  const font=(bold?"650 ":"")+size+"px "+(mono?'Consolas,"Courier New",monospace':'system-ui,"Segoe UI",sans-serif');
  context.font=font;
  const lineHeight=size*1.42;
  const lines=wrap(text,width-2*margin-indent);
  for(const line of lines){
   if(y+lineHeight>height-margin)await savePage();
   context.font=font;context.fillStyle=color;context.fillText(line,margin+indent,y+size);
   y+=lineHeight;
  }
  y+=gap;
 }
 function flatText(node){
  if(node.nodeType===Node.TEXT_NODE)return node.textContent;
  if(node.nodeName==="BR")return "\n";
  if(node.nodeName==="IMG")return "[Image: "+(node.getAttribute("alt")||node.getAttribute("src")||"illustration")+"]";
  return [...node.childNodes].map(flatText).join("");
 }
 async function imageBlock(node,indent){
  const src=node.getAttribute("src"),description=node.getAttribute("alt")||"Illustration";
  if(src?.startsWith(siteRoot)){
   try{
    const image=new Image();
    if(new URL(src).origin!==location.origin)image.crossOrigin="anonymous";
    image.src=src;
    await Promise.race([image.decode(),new Promise((_,reject)=>setTimeout(()=>reject(new Error()),4500))]);
    const factor=Math.min((width-margin*2-indent)/image.naturalWidth,330/image.naturalHeight,1);
    const drawnHeight=image.naturalHeight*factor;
    if(y+drawnHeight>height-margin)await savePage();
    context.drawImage(image,margin+indent,y,image.naturalWidth*factor,drawnHeight);y+=drawnHeight+6;
    if(node.alt)await textBlock(node.alt,{size:9,indent,color:"#536b7e"});
    return;
   }catch{}
  }
  await textBlock("[Image: "+description+"]"+(src?" "+src:""),{size:9,indent,color:"#536b7e"});
 }
 async function block(node,indent=0){
  const tag=node.nodeName;
  if(node.nodeType===Node.TEXT_NODE){
   if(node.textContent.trim())await textBlock(node.textContent.trim(),{indent});
   return;
  }
  if(tag==="IMG"){await imageBlock(node,indent);return;}
  if(tag==="PRE"){await textBlock(node.textContent,{size:9,mono:true,indent,gap:7});return;}
  if(tag==="TABLE"){
   for(const row of node.querySelectorAll("tr")){
    const values=[...row.cells].map(cell=>flatText(cell).trim());
    await textBlock(values.join("  |  "),{size:9,indent,bold:row.cells[0]?.tagName==="TH"});
   }
   return;
  }
  if(tag==="OL"||tag==="UL"){
   let index=0;
   for(const item of node.children){
    await textBlock((tag==="OL"?++index+". ":"• ")+flatText(item).trim(),{indent:indent+11});
   }
   return;
  }
  if(/^H[1-6]$/.test(tag)){
   const size=tag==="H1"?24:tag==="H2"?17:13;
   if(y+size*3>height-margin)await savePage();
   await textBlock(flatText(node).trim(),{size,bold:true,indent,color:"#154666",gap:7});
   return;
  }
  if(tag==="A"){
   const href=node.getAttribute("href");
   await textBlock(flatText(node).trim()+(href?" · "+href:""),{size:10,indent,color:"#145f80"});
   return;
  }
  if(tag==="P"||tag==="BLOCKQUOTE"){
   const images=node.querySelectorAll("img");
   if(images.length){
    const copy=node.cloneNode(true);
    copy.querySelectorAll("img").forEach(image=>image.remove());
    if(copy.textContent.trim())await textBlock(flatText(copy).trim(),{indent});
    for(const image of images)await imageBlock(image,indent);
   }else await textBlock(flatText(node).trim(),{indent:tag==="BLOCKQUOTE"?indent+12:indent});
   return;
  }
  for(const child of node.childNodes)await block(child,indent);
 }
 beginPage();
 for(const child of template.content.childNodes)await block(child);
 await savePage();
 return packPdf(pages,canvas.width,canvas.height,width,height);
}


const sizes = [10, 20, 30, 50, 100];
const mounts = new WeakMap();
const collator = new Intl.Collator(undefined, {numeric:true, sensitivity:"base"});
const numberText = /^[-+]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?$/;
const textOf = element => element?.textContent.trim() || "";
const html = value => String(value ?? "").replace(/[&<>"']/g, char =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const unique = values => [...new Set(values)];
const clamp = (n, minimum, maximum) => Math.min(maximum, Math.max(minimum, n));
const getBy = (root, selector) => root.querySelector(selector);
let instanceId = 0;

function make(tag, cls) {
  const element = document.createElement(tag);
  if (cls) element.className = cls;
  return element;
}
function snapshotRows(rows, columns) {
  return Array.from(rows, (row, index) => ({
    index,
    cells: Array.from({length:columns.length}, (_, col) => row.cells[col]?.cloneNode(true) || make("td")),
    texts: Array.from({length:columns.length}, (_, col) => textOf(row.cells[col])),
    sort: Array.from({length:columns.length}, (_, col) => row.cells[col]?.dataset.sortValue ?? textOf(row.cells[col])),
  }));
}
function distinctParts(value, label) {
  if (!value) return [""];
  return /^(?:used in|pos|tags?|categor(?:y|ies)|subjects?|collections?|domains?)$/i.test(label)
    ? unique(value.split(/[,;\/]/).map(piece => piece.trim()).filter(Boolean))
    : [value];
}
function signedNumber(value) {
  return numberText.test(value) ? Number(value.replaceAll(",", "")) : null;
}
function compareText(left, right) {
  if (!left || !right) return left ? -1 : right ? 1 : 0;
  const a = signedNumber(left), b = signedNumber(right);
  return a !== null && b !== null ? a - b : collator.compare(left, right);
}
function viewKey(table, columns, name) {
  const scope = name || table.dataset.tableKey || location.pathname + location.hash;
  const header = columns.map(column => column.label).join("|");
  const ordinal = table.dataset.tableOrdinal || "";
  return "foundation-table-v1:" + scope + ":" + ordinal + ":" + header;
}
function readView(key, defaults) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (!saved) return defaults();
    const base = defaults(), ids = new Set(base.order);
    const choose = value => Array.isArray(value) ? unique(value.filter(id => ids.has(id))) : [];
    const widths = {};
    for (const [id, width] of Object.entries(saved.widths || {}))
      if (ids.has(id) && Number.isFinite(width)) widths[id] = clamp(width, 72, 1200);
    const order = choose(saved.order);
    const hidden = choose(saved.hidden).slice(0, Math.max(0, ids.size - 1));
    const sort = saved.sort && ids.has(saved.sort.id) && ["ascending","descending"].includes(saved.sort.direction) ? saved.sort : null;
    return {
      order:[...order, ...base.order.filter(id => !order.includes(id))], hidden,
      pinned:choose(saved.pinned), filters:saved.filters === undefined ? base.filters : choose(saved.filters),
      widths, locked:saved.locked === true, sort, size:sizes.includes(saved.size) ? saved.size : base.size,
    };
  } catch { return defaults(); }
}
function saveView(key, state) {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
}
function normalizedHead(table) {
  if (table.tHead?.rows.length === 1) return table.tHead.rows[0];
  if (table.tHead) return null;
  const first = table.rows[0];
  if (!first || ![...first.cells].some(cell => cell.tagName === "TH")) return null;
  table.createTHead().append(first);
  return first;
}

function mount(table, options = {}) {
  if (mounts.has(table)) return mounts.get(table);
  const header = normalizedHead(table);
  const body = table.tBodies[0] || table.createTBody();
  if (!header?.cells.length || [...table.rows].some(row =>
    [...row.cells].some(cell => cell.colSpan !== 1 || cell.rowSpan !== 1))) return null;
  const id = ++instanceId;
  const columns = [...header.cells].map((cell, index) => ({
    id:"c" + index, index, label:textOf(cell) || "Column " + (index + 1),
  }));
  const columnMap = new Map(columns.map(column => [column.id, column]));
  const ids = columns.map(column => column.id);
  const authoredOrder=table.hasAttribute("data-authored-order");
  const defaultState = () => ({order:[...ids],hidden:[],pinned:authoredOrder?[ids[0]]:[],filters:[...ids],widths:{},locked:false,sort:null,size:20});
  const key = viewKey(table, columns, options.key);
  let view = readView(key, defaultState);
  if(authoredOrder)view.sort=null;
  let sourceRows = snapshotRows([...table.tBodies].flatMap(group => [...group.rows]), columns);
  let active = new Map(), draft = new Map(), page = 0, matched = [], query = "", activePanel = "";
  let values = new Map(), defaults = new Map();
  const names = options.caption || table.caption?.textContent.trim() || "Data table";

  const wrapper = make("section","ft-wrap");
  const toolbar = make("div","ft-toolbar");
  toolbar.innerHTML = `
    <label class="ft-search-label"><span class="ft-visually-hidden">Search this table</span>
      <input type="search" class="ft-search" placeholder="Search this table…"></label>
    <div class="ft-actions">
      <button type="button" data-ft-panel="filters" aria-controls="ft-panel-${id}" aria-expanded="false">Filters</button>
      <button type="button" data-ft-panel="columns" aria-controls="ft-panel-${id}" aria-expanded="false">Columns</button>
      <button type="button" data-ft-panel="export" aria-controls="ft-panel-${id}" aria-expanded="false">Export</button>
      <button type="button" data-ft-reset="filters">Reset filters</button>
      <button type="button" data-ft-reset="view">Reset view</button>
      ${authoredOrder?'<button type="button" data-ft-reset="order" disabled>Restore source order</button>':""}
    </div>`;
  const panel = make("div","ft-panel");
  panel.id = "ft-panel-" + id;
  panel.hidden = true;
  const applied = make("div","ft-applied");
  const frame = make("div","ft-frame");
  frame.tabIndex = 0; frame.setAttribute("role","region");frame.setAttribute("aria-label",names + ", scrollable");
  const empty = make("p","ft-empty");empty.hidden = true;empty.textContent = "No rows match these filters.";
  const footer = make("div","ft-footer");
  footer.innerHTML = `<p class="ft-count" role="status"></p>
    <label class="ft-page-size">Rows per page <select>${sizes.map(size => `<option value="${size}">${size}</option>`).join("")}</select></label>
    <nav class="ft-pagination" aria-label="Table pagination">
      <button type="button" data-ft-page="first" aria-label="First page">«</button>
      <button type="button" data-ft-page="prev" aria-label="Previous page">‹</button>
      <label class="ft-page-number"><span class="ft-visually-hidden">Page number</span><input type="number" min="1" inputmode="numeric"></label>
      <span class="ft-page-total"></span>
      <button type="button" data-ft-page="next" aria-label="Next page">›</button>
      <button type="button" data-ft-page="last" aria-label="Last page">»</button>
    </nav>`;
  const notice = make("p","ft-notice");notice.setAttribute("role","status");
  const existingFrame = table.parentElement?.classList.contains("reader-table") ? table.parentElement : null;
  (existingFrame || table).before(wrapper);
  wrapper.append(toolbar, panel, applied, frame, empty, footer, notice);
  frame.append(table);
  if (existingFrame && !existingFrame.children.length) existingFrame.remove();
  table.classList.add("ft-table");
  for (const old of table.querySelectorAll(":scope > colgroup")) old.remove();
  for (const group of [...table.tBodies]) if (group !== body) group.remove();
  const cols = make("colgroup");
  table.tHead.before(cols);
  const search = getBy(toolbar, ".ft-search");
  const sizeSelect = getBy(footer,"select");

  function visibleColumns() {
    const visible = view.order.filter(col => !view.hidden.includes(col));
    return [...visible.filter(col => view.pinned.includes(col)), ...visible.filter(col => !view.pinned.includes(col))];
  }
  function initializeValues() {
    values = new Map(columns.map(col => [col.id, unique(sourceRows.flatMap(row => distinctParts(row.texts[col.index], col.label))).sort(collator.compare)]));
    defaults = new Map(columns.map(col => {
      const lengths = sourceRows.slice(0,100).map(row => row.texts[col.index].length).sort((a,b) => a-b);
      const representative = lengths[Math.floor(lengths.length * .68)] || 0;
      return [col.id,clamp(Math.max(col.label.length*8 + 43, representative*6 + 20),90,310)];
    }));
  }
  function widthOf(col) {
    return view.widths[col] ?? defaults.get(col);
  }
  function syncPinOffsets() {
    let offset = 0;
    for (const heading of header.cells) {
      if (!view.pinned.includes(heading.dataset.ftCol)) continue;
      table.querySelectorAll('[data-ft-col="' + heading.dataset.ftCol + '"]').forEach(cell => {
        cell.classList.add("ft-pinned");
        cell.style.setProperty("--ft-pin",offset + "px");
      });
      offset += heading.getBoundingClientRect().width;
    }
  }
  function syncWidths() {
    const shown=visibleColumns();
    const minimum = shown.reduce((sum, col) => sum + widthOf(col), 0);
    table.style.width = "max(100%, " + minimum + "px)";
    for (const [index, col] of shown.entries()) cols.children[index].style.width = widthOf(col) + "px";
    syncPinOffsets();
  }
  function matches(row, filter = active, omit = "") {
    if (query && !row.texts.some(value => value.toLocaleLowerCase().includes(query))) return false;
    for (const [id, chosen] of filter) {
      if (id === omit || !chosen.size) continue;
      const column = columnMap.get(id);
      if (!column || !distinctParts(row.texts[column.index], column.label).some(value => chosen.has(value))) return false;
    }
    return true;
  }
  function moveColumn(from, to) {
    if (view.locked || from === to || view.pinned.includes(from) !== view.pinned.includes(to)) return;
    const before = view.order.indexOf(from), after = view.order.indexOf(to);
    if (before < 0 || after < 0) return;
    view.order.splice(before,1);
    view.order.splice(after,0,from);
    syncView();
    getBy(header, '[data-ft-move="' + from + '"]')?.focus({preventScroll:true});
  }
  function freezeWidths() {
    for (const cell of header.cells) {
      const size=cell.getBoundingClientRect().width;
      if(size)view.widths[cell.dataset.ftCol]=size;
    }
  }
  function setWidth(column, value) {
    view.widths[column] = clamp(Math.round(value),72,1200);
    const separator = getBy(header,'[data-ft-resize="' + column + '"]');
    separator?.setAttribute("aria-valuenow",String(view.widths[column]));
    syncWidths();
  }
  function sortedRows() {
    const rows = sourceRows.filter(row => matches(row));
    if (view.sort) {
      const column = columnMap.get(view.sort.id);
      const sign = view.sort.direction === "ascending" ? 1 : -1;
      rows.sort((a,b) => compareText(a.sort[column.index],b.sort[column.index])*sign || a.index-b.index);
    }
    return rows;
  }
  function pages() { return Math.max(1, Math.ceil(matched.length / view.size)); }
  function renderRows() {
    matched = sortedRows();
    page = clamp(page,0,pages()-1);
    const shown = visibleColumns();
    const fragment = document.createDocumentFragment();
    const end = Math.min(matched.length,(page+1)*view.size);
    for (const row of matched.slice(page*view.size,end)) {
      const tr = make("tr");
      for (const id of shown) {
        const cell = row.cells[columnMap.get(id).index].cloneNode(true);
        cell.dataset.ftCol = id;
        if (view.pinned.includes(id)) cell.classList.add("ft-pinned");
        tr.append(cell);
      }
      fragment.append(tr);
    }
    body.replaceChildren(fragment);
    empty.hidden = matched.length > 0 || sourceRows.length === 0;
    getBy(footer,".ft-count").textContent = matched.length
      ? "Showing " + (page*view.size+1).toLocaleString() + "–" + end.toLocaleString() + " of " + matched.length.toLocaleString()
      : sourceRows.length ? "0 matching rows" : "No rows";
    getBy(footer,".ft-page-total").textContent = "of " + pages();
    const pageNumber = getBy(footer,'input[type="number"]');
    pageNumber.value = String(page+1); pageNumber.max = String(pages());pageNumber.disabled = pages()===1;
    for (const control of footer.querySelectorAll("[data-ft-page]")) {
      control.disabled = ["first","prev"].includes(control.dataset.ftPage) ? page === 0 : page >= pages()-1;
    }
    sizeSelect.value=String(view.size);
    applied.hidden=!active.size;
    applied.innerHTML = [...active].filter(([,values]) => values.size).map(([id,values]) => {
      const label = columnMap.get(id)?.label || "";
      const picked = [...values].map(value => value || "(Blank)").join(", ");
      return `<button type="button" data-ft-clear="${id}" title="${html(picked)}">${html(label)} · ${values.size} <span aria-hidden="true">×</span><span class="ft-visually-hidden"> Clear filter</span></button>`;
    }).join("");
    syncPinOffsets();
  }
  function renderHeaders() {
    const restore=getBy(toolbar,'[data-ft-reset="order"]');
    if(restore)restore.disabled=!view.sort;
    const shown = visibleColumns();
    cols.replaceChildren(...shown.map(() => make("col")));
    header.innerHTML = shown.map(id => {
      const {label} = columnMap.get(id);
      const sort = view.sort?.id === id ? view.sort.direction : "";
      const pin = view.pinned.includes(id);
      return `<th scope="col" data-ft-col="${id}" ${sort?`aria-sort="${sort}"`:""} class="${pin?"ft-pinned":""}">
        <div class="ft-heading">
          <button type="button" class="ft-move" data-ft-move="${id}" ${view.locked?"disabled":""}
            aria-label="Move ${html(label)} column" title="Drag or use Left and Right arrow keys">⠿</button>
          <button type="button" class="ft-sort" data-ft-sort="${id}" title="Sort by ${html(label)}">${html(label)} <span aria-hidden="true">${sort==="ascending"?"↑":sort==="descending"?"↓":"↕"}</span></button>
          ${pin?'<span class="ft-pin-mark" title="Pinned">●</span>':""}
          <span class="ft-resize" data-ft-resize="${id}" role="separator" aria-orientation="vertical"
            aria-label="Resize ${html(label)} column" title="Drag or use Left and Right arrow keys to resize" tabindex="${view.locked?"-1":"0"}"
            aria-disabled="${view.locked}" aria-valuemin="72" aria-valuemax="1200" aria-valuenow="${widthOf(id)}"></span>
        </div></th>`;
    }).join("");
    syncWidths();
  }
  function syncView() {
    saveView(key,view);
    renderHeaders();
    renderRows();
  }
  function sortBy(id) {
    view.sort = view.sort?.id === id && view.sort.direction === "ascending"
      ? {id,direction:"descending"} : {id,direction:"ascending"};
    page=0;syncView();
    getBy(header,'[data-ft-sort="' + id + '"]')?.focus({preventScroll:true});
  }
  function setPanel(name, focus=false) {
    activePanel=name;
    panel.hidden=!name;
    for (const button of toolbar.querySelectorAll("[data-ft-panel]"))
      button.setAttribute("aria-expanded",String(button.dataset.ftPanel===name));
    if (!name) { panel.replaceChildren();return; }
    if(name==="columns")renderColumns();
    else if(name==="filters")renderFilters();
    else renderExport();
    if(focus)panel.querySelector("input,button")?.focus();
  }
  function renderColumns() {
    const searchValue=getBy(panel,'[data-ft-column-search]')?.value || "";
    panel.innerHTML = `<fieldset class="ft-settings"><legend>Choose table columns</legend>
      <label class="ft-visually-hidden" for="ft-col-search-${id}">Search columns</label>
      <input id="ft-col-search-${id}" data-ft-column-search type="search" placeholder="Search columns…">
      <div class="ft-actions"><button type="button" data-ft-columns="all">Select all</button><button type="button" data-ft-columns="none">Unselect all</button>
        <button type="button" data-ft-columns="default">Default</button><button type="button" data-ft-columns="widths">Reset widths</button>
        <label class="ft-option"><input type="checkbox" role="switch" data-ft-lock ${view.locked?"checked":""}> Lock column layout</label></div>
      <div class="ft-column-list">${view.order.map(id=>{
        const label=columnMap.get(id).label,visible=!view.hidden.includes(id);
        return `<div class="ft-column-option" data-ft-option><label class="ft-option">
          <input type="checkbox" data-ft-visible="${id}" ${visible?"checked":""} ${visible&&visibleColumns().length===1?"disabled":""}> ${html(label)}</label>
          <label class="ft-option"><input type="checkbox" data-ft-pin="${id}" ${view.pinned.includes(id)?"checked":""} ${view.locked?"disabled":""}>
          <span>Pin<span class="ft-visually-hidden"> ${html(label)} column</span></span></label></div>`;
      }).join("")}</div></fieldset>`;
    const input=getBy(panel,'[data-ft-column-search]');
    input.value=searchValue;filterOptions(input,"[data-ft-option]");
  }
  function renderFilters(){
    const enabled = view.filters.map(id => columnMap.get(id)).filter(Boolean);
    panel.innerHTML = `<div class="ft-settings">
      <div class="ft-settings-heading"><strong>Filter table</strong><div class="ft-actions">
      <button type="button" data-ft-filter-action="apply">Apply filters</button>
      <button type="button" data-ft-filter-action="reset">Reset filters</button></div></div>
      <details class="ft-filter-settings"><summary>Filter settings</summary><fieldset><legend>Choose visible filters</legend>
      <label class="ft-visually-hidden" for="ft-filter-search-${id}">Search filters</label>
      <input id="ft-filter-search-${id}" type="search" data-ft-filter-search placeholder="Search filters…">
      <div class="ft-actions"><button type="button" data-ft-filter-action="all">Select all</button>
      <button type="button" data-ft-filter-action="none">Unselect all</button><button type="button" data-ft-filter-action="default">Default</button></div>
      <div class="ft-column-list">${columns.map(({id,label})=>`<label class="ft-option" data-ft-filter-option><input type="checkbox" data-ft-filter-visible="${id}" ${view.filters.includes(id)?"checked":""}> ${html(label)}</label>`).join("")}</div></fieldset></details>
      <div class="ft-filters">${enabled.map(column => `<details class="ft-facet" data-ft-facet="${column.id}"><summary>${html(column.label)}<span data-ft-facet-count></span></summary></details>`).join("")||'<p>No filter fields selected. Use Filter settings to add one.</p>'}</div></div>`;
    syncFacetCounts();
  }
  function syncFacetCounts(){
    for(const details of panel.querySelectorAll("[data-ft-facet]")){
      const count=draft.get(details.dataset.ftFacet)?.size || 0;
      getBy(details,"[data-ft-facet-count]").textContent=count?" · "+count:"";
    }
  }
  function buildFacet(details) {
    if (getBy(details,".ft-values")) return;
    const id=details.dataset.ftFacet, column=columnMap.get(id);
    const choices=values.get(id)||[];
    const counts=new Map();
    for(const row of sourceRows){
      if(!matches(row,draft,id))continue;
      for(const piece of distinctParts(row.texts[column.index],column.label))counts.set(piece,(counts.get(piece)||0)+1);
    }
    const block=make("div","ft-values");
    block.innerHTML=`<input type="search" data-ft-value-search aria-label="Search ${html(column.label)} values" placeholder="Search values…">
      <div class="ft-actions"><button type="button" data-ft-value-action="all">Select visible</button><button type="button" data-ft-value-action="clear">Clear selection</button></div>
      <div class="ft-value-list">${choices.map(value=>`<label class="ft-option" data-ft-value-option>
        <input type="checkbox" data-ft-value="${html(value)}" ${draft.get(id)?.has(value)?"checked":""}> <span>${html(value||"(Blank)")}</span><small>${counts.get(value)||0}</small>
      </label>`).join("")||'<p>No values available.</p>'}</div>`;
    details.append(block);
  }
  function filterOptions(input, selector) {
    const query=input.value.trim().toLocaleLowerCase();
    const root=input.closest(".ft-values, fieldset");
    for(const option of root.querySelectorAll(selector))option.hidden=!textOf(option).toLocaleLowerCase().includes(query);
  }
  function filterControlChanged(){
    const expanded=[...panel.querySelectorAll("[data-ft-facet][open]")].map(element=>element.dataset.ftFacet);
    const settings=getBy(panel,".ft-filter-settings")?.open;
    renderFilters();
    if(settings)getBy(panel,".ft-filter-settings").open=true;
    for(const id of expanded){
      const facet=getBy(panel,'[data-ft-facet="' + id + '"]');
      if(facet){facet.open=true;buildFacet(facet);}
    }
  }
  function resetFilters(){
    query="";search.value="";active=new Map();draft=new Map();page=0;renderRows();
    if(activePanel==="filters")filterControlChanged();
  }
  function resetView(){
    view=defaultState();page=0;syncView();
    if(activePanel)setPanel(activePanel);
  }
  function renderExport(){
    panel.innerHTML=`<div class="ft-settings"><strong>Export table</strong>
      <p>Exports include matching rows from every page and the visible columns in their current order.</p>
      <div class="ft-actions"><button type="button" data-ft-export="csv">CSV</button>
      <button type="button" data-ft-export="json">JSON</button><button type="button" data-ft-export="pdf">PDF</button></div></div>`;
  }
  function showNotice(content) {
    notice.textContent=content;
  }
  async function exportTable(format){
    const columns=visibleColumns().map(id=>columnMap.get(id)),labels=columns.map(column=>column.label);
    const rows=matched.map(row=>columns.map(column=>row.texts[column.index]));
    const base="foundation-"+(options.exportName||"table").replace(/[^a-z0-9_-]+/gi,"-").toLowerCase();
    try{
      let blob;
      if(format==="json")blob=new Blob([JSON.stringify({columns:labels,rows},null,2)],{type:"application/json"});
      else if(format==="csv"){
        const cell=value=>'"'+(/^(?:[\t\r\n]|\s*[=+@-])/.test(value)?"'":"")+value.replaceAll('"','""')+'"';
        blob=new Blob(["\ufeff"+[labels,...rows].map(row=>row.map(cell).join(",")).join("\r\n")+"\r\n"],{type:"text/csv;charset=utf-8"});
      }else{
        showNotice("Preparing PDF…");
        const markup=`<h1>${html(names)}</h1><table><thead><tr>${labels.map(label=>"<th>"+html(label)+"</th>").join("")}</tr></thead><tbody>${rows.map(row=>"<tr>"+row.map(cell=>"<td>"+html(cell)+"</td>").join("")+"</tr>").join("")}</tbody></table>`;
        blob=await renderSectionPdf({title:names},markup);
      }
      const url=URL.createObjectURL(blob),link=make("a");
      link.href=url;link.download=base+"."+format;link.click();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
      showNotice(format.toUpperCase()+" export downloaded.");
    }catch{showNotice("The export could not be generated.");}
  }
  function panelClick(event){
    const button=event.target.closest("button");
    if(!button)return;
    const columnsAction=button.dataset.ftColumns,filterAction=button.dataset.ftFilterAction,valueAction=button.dataset.ftValueAction;
    if(columnsAction){
      if(columnsAction==="all"||columnsAction==="default")view.hidden=[];
      if(columnsAction==="none")view.hidden=visibleColumns().length?view.order.filter(id=>id!==visibleColumns()[0]):view.order.slice(1);
      if(columnsAction==="default"){view.order=[...ids];view.pinned=[];}
      if(columnsAction==="widths")view.widths={};
      syncView();renderColumns();getBy(panel,'[data-ft-columns="'+columnsAction+'"]')?.focus();return;
    }
    if(filterAction==="apply"){
      active=new Map([...draft].filter(([,values])=>values.size).map(([id,values])=>[id,new Set(values)]));
      page=0;renderRows();showNotice("Filters applied.");return;
    }
    if(filterAction==="reset"){resetFilters();return;}
    if(filterAction){
      view.filters=filterAction==="none"?[]:[...ids];saveView(key,view);filterControlChanged();
      getBy(panel,'[data-ft-filter-action="'+filterAction+'"]')?.focus();return;
    }
    if(valueAction){
      const details=button.closest("[data-ft-facet]"),id=details.dataset.ftFacet;
      const chosen=draft.get(id)||new Set();
      if(valueAction==="clear")chosen.clear();
      for(const input of details.querySelectorAll("[data-ft-value]")){
        if(valueAction==="all"&&!input.closest("label").hidden)chosen.add(input.dataset.ftValue);
        input.checked=chosen.has(input.dataset.ftValue);
      }
      draft.set(id,chosen);syncFacetCounts();return;
    }
    if(button.dataset.ftExport)exportTable(button.dataset.ftExport);
  }
  panel.addEventListener("click",panelClick);
  panel.addEventListener("toggle",event=>{
    if(event.target.matches("[data-ft-facet]")&&event.target.open)buildFacet(event.target);
  },true);
  panel.addEventListener("input",event=>{
    const input=event.target;
    if(input.hasAttribute("data-ft-column-search"))filterOptions(input,"[data-ft-option]");
    if(input.hasAttribute("data-ft-filter-search"))filterOptions(input,"[data-ft-filter-option]");
    if(input.hasAttribute("data-ft-value-search"))filterOptions(input,"[data-ft-value-option]");
  });
  panel.addEventListener("change",event=>{
    const input=event.target,{ftVisible:visible,ftPin:pin,ftFilterVisible:filter,ftValue:value}=input.dataset;
    if(visible||pin||input.hasAttribute("data-ft-lock")){
      if(visible)view.hidden=input.checked?view.hidden.filter(id=>id!==visible):unique([...view.hidden,visible]);
      if(pin)view.pinned=input.checked?unique([...view.pinned,pin]):view.pinned.filter(id=>id!==pin);
      if(input.hasAttribute("data-ft-lock"))view.locked=input.checked;
      syncView();renderColumns();
      const selector=visible?'[data-ft-visible="'+visible+'"]':pin?'[data-ft-pin="'+pin+'"]':"[data-ft-lock]";
      getBy(panel,selector)?.focus();return;
    }
    if(filter){
      view.filters=input.checked?unique([...view.filters,filter]):view.filters.filter(id=>id!==filter);
      saveView(key,view);filterControlChanged();getBy(panel,'[data-ft-filter-visible="'+filter+'"]')?.focus();return;
    }
    if(value!==undefined){
      const id=input.closest("[data-ft-facet]").dataset.ftFacet,choice=value;
      const chosen=draft.get(id)||new Set();
      if(input.checked)chosen.add(choice);else chosen.delete(choice);
      draft.set(id,chosen);syncFacetCounts();
    }
  });
  toolbar.addEventListener("click",event=>{
    const button=event.target.closest("button");
    if(!button)return;
    if(button.dataset.ftPanel){
      const next=activePanel===button.dataset.ftPanel?"":button.dataset.ftPanel;
      if(next==="filters"&&activePanel!=="filters")draft=new Map([...active].map(([id,values])=>[id,new Set(values)]));
      setPanel(next);
    }
    if(button.dataset.ftReset==="filters")resetFilters();
    if(button.dataset.ftReset==="view")resetView();
    if(button.dataset.ftReset==="order"){
      const previous=view.sort?.id;
      view.sort=null;page=0;syncView();showNotice("Source order restored.");
      if(previous)getBy(header,'[data-ft-sort="'+previous+'"]')?.focus();
    }
  });
  search.addEventListener("input",()=>{query=search.value.trim().toLocaleLowerCase();page=0;renderRows();});
  applied.addEventListener("click",event=>{
    const key=event.target.closest("[data-ft-clear]")?.dataset.ftClear;
    if(!key)return;
    active.delete(key);draft.delete(key);page=0;renderRows();
    if(activePanel==="filters")filterControlChanged();
  });
  footer.addEventListener("click",event=>{
    const action=event.target.closest("[data-ft-page]")?.dataset.ftPage;
    if(!action)return;
    page={first:0,prev:page-1,next:page+1,last:pages()-1}[action];renderRows();
  });
  sizeSelect.onchange=()=>{view.size=Number(sizeSelect.value);page=0;saveView(key,view);renderRows();};
  getBy(footer,'input[type="number"]').onchange=event=>{page=clamp((Number(event.target.value)||1)-1,0,pages()-1);renderRows();};
  header.addEventListener("click",event=>{
    const id=event.target.closest("[data-ft-sort]")?.dataset.ftSort;
    if(id)sortBy(id);
  });
  header.addEventListener("keydown",event=>{
    if(view.locked||!["ArrowLeft","ArrowRight"].includes(event.key))return;
    const move=event.target.dataset.ftMove,resize=event.target.dataset.ftResize;
    if(!move&&!resize)return;
    event.preventDefault();
    const direction=event.key==="ArrowLeft"?-1:1;
    if(resize){freezeWidths();setWidth(resize,widthOf(resize)+(event.shiftKey?30:10)*direction);saveView(key,view);return;}
    const shown=visibleColumns(),target=shown[shown.indexOf(move)+direction];
    if(target)moveColumn(move,target);
  });
  let pointer=null;
  header.addEventListener("pointerdown",event=>{
    if(view.locked||event.button!==0)return;
    const handle=event.target.closest("[data-ft-resize],[data-ft-move]");
    if(!handle)return;
    const {ftResize:resize,ftMove:move}=handle.dataset;
    if(resize)freezeWidths();
    pointer={handle,id:event.pointerId,column:resize||move,resize:!!resize,start:event.clientX,
      width:resize?widthOf(resize):0,target:null};
    handle.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  header.addEventListener("pointermove",event=>{
    if(!pointer||event.pointerId!==pointer.id)return;
    if(pointer.resize){setWidth(pointer.column,pointer.width+event.clientX-pointer.start);return;}
    if(Math.abs(event.clientX-pointer.start)<4)return;
    const target=document.elementFromPoint(event.clientX,event.clientY)?.closest("th[data-ft-col]");
    const valid=target?.closest("table")===table&&view.pinned.includes(target.dataset.ftCol)===view.pinned.includes(pointer.column);
    pointer.target?.classList.remove("ft-drop");
    pointer.target=valid?target:null;
    pointer.target?.classList.add("ft-drop");
  });
  function endPointer(event,cancel=false){
    if(!pointer||event.pointerId!==pointer.id)return;
    const state=pointer;pointer=null;
    state.target?.classList.remove("ft-drop");
    if(state.handle.hasPointerCapture(event.pointerId))state.handle.releasePointerCapture(event.pointerId);
    if(state.resize)saveView(key,view);
    else if(!cancel&&state.target)moveColumn(state.column,state.target.dataset.ftCol);
  }
  header.addEventListener("pointerup",endPointer);
  header.addEventListener("pointercancel",event=>endPointer(event,true));
  wrapper.addEventListener("keydown",event=>{
    if(event.key!=="Escape"||!activePanel)return;
    const opener=getBy(toolbar,'[data-ft-panel="'+activePanel+'"]');
    setPanel("");opener?.focus();event.stopPropagation();
  });
  if(typeof ResizeObserver==="function"){
    const observer=new ResizeObserver(()=>{
      if(!frame.isConnected){observer.disconnect();return;}
      syncPinOffsets();
    });
    observer.observe(frame);
  }
  initializeValues();syncView();
  const api={
    replaceRows(rows){
      sourceRows=snapshotRows(rows,columns);initializeValues();syncWidths();renderRows();
    },
  };
  mounts.set(table,api);
  return api;
}

function enhance(root=document, prefix=""){
  root.querySelectorAll("table").forEach((table,index)=>{
    if(!table.dataset.tableOrdinal)table.dataset.tableOrdinal=String(index+1);
    mount(table,{key:prefix||undefined,exportName:"table-"+(index+1)});
  });
}
window.FoundationTables=Object.freeze({mount,enhance});
})();

document.addEventListener("DOMContentLoaded",()=>{
 document.documentElement.setAttribute("data-foundation-guide","");
 FoundationTables.enhance(document,location.pathname);
});

(() => {const style=document.createElement("style");style.textContent="\n:root{--interaction-tone:var(--focus,var(--accent,#4097c5))}\n:where(a,button,input,select,textarea,summary,[tabindex]):focus-visible{\n outline:2px solid color-mix(in srgb,var(--interaction-tone) 68%,var(--line,#61758b));outline-offset:2px\n}\n.module-card,.stat{--interaction-tone:var(--tile-tone,var(--focus,var(--accent,#4097c5)))}\n.info-pill{--interaction-tone:var(--pill-tone,var(--focus,var(--accent,#4097c5)))}\n.library-root-row,.library-child-row{--interaction-tone:var(--sidebar-icon-color,var(--focus,var(--accent,#4097c5)))}\n.area-header,.area-view .doc-card{--interaction-tone:var(--entry-tone,var(--area-tone,var(--focus,var(--accent,#4097c5))))}\n.search-line:is(:hover,:focus-within){\n border-color:color-mix(in srgb,var(--interaction-tone) 50%,var(--line));outline:none;\n box-shadow:0 0 0 2px color-mix(in srgb,var(--interaction-tone) 14%,transparent)\n}\n.search-line input:focus-visible{outline:none}\n:where(.module-card,.doc-card,.info-pill,.icon-control,.reader-nav-link,.area-filter .text-filter,\n .text-filter,.personal-form input:not([type=\"checkbox\"]),.personal-form textarea,.ft-wrap button,.ft-wrap input:not([type=\"checkbox\"]),.ft-wrap select):is(:hover,:focus-visible):not(:disabled){\n border-color:color-mix(in srgb,var(--interaction-tone) 45%,var(--line,#61758b));\n box-shadow:0 0 0 2px color-mix(in srgb,var(--interaction-tone) 12%,transparent)\n}\n[data-theme=\"dashboard\"] :is(.module-card,.doc-card):is(:hover,:focus-visible){\n border-color:color-mix(in srgb,var(--interaction-tone) 52%,var(--line))\n}\n.appearance-dialog{--interaction-tone:var(--dialog-accent)}\n.appearance-dialog :is(button,select):is(:hover,:focus-visible,.appearance-tile[aria-pressed=\"true\"],[data-content-width][aria-pressed=\"true\"]){\n border-color:color-mix(in srgb,var(--dialog-accent) 58%,var(--dialog-line));\n box-shadow:0 0 0 2px color-mix(in srgb,var(--dialog-accent) 13%,transparent)\n}\n.library-root-row:has(.nav-item.active),.library-child-row:has([aria-current]){\n background:color-mix(in srgb,var(--interaction-tone) 8%,var(--nav));\n box-shadow:inset 2px 0 color-mix(in srgb,var(--interaction-tone) 55%,var(--nav))\n}\n:where(.settings-panel a,.library-overflow,.library-caret,.library-topic):is(:hover,:focus-visible){\n box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--interaction-tone) 24%,transparent)\n}\n@media(forced-colors:active){\n .search-line:focus-within{outline:2px solid Highlight;outline-offset:2px}\n :where(a,button,input,select,textarea,summary,[tabindex]):focus-visible{outline-color:Highlight}\n}\n";document.head.append(style);})();

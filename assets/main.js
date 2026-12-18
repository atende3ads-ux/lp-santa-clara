const $=s=>document.querySelector(s)
const nav=$('nav'), toggle=$('#toggle')
function menu(open){
  nav.classList.toggle('open',open)
  toggle.setAttribute('aria-expanded',String(open))
}
toggle.onclick=()=>menu(!nav.classList.contains('open'))
nav.onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const dialog=$('dialog'), tiles=[...document.querySelectorAll('.tile')]
let current=0
function show(i){
  current=(i+tiles.length)%tiles.length
  const figure=$('figure')
  figure.innerHTML=tiles[current].innerHTML
  if(!figure.querySelector('img'))figure.className='tile'
  else figure.className=''
  if(!dialog.open)dialog.showModal()
}
tiles.forEach((tile,i)=>tile.onclick=()=>show(i))
const [closeBtn,prev,next]=dialog.querySelectorAll('button')
closeBtn.onclick=()=>dialog.close()
prev.onclick=()=>show(current-1)
next.onclick=()=>show(current+1)
dialog.onkeydown=e=>{
  if(e.key==='ArrowLeft')prev.click()
  if(e.key==='ArrowRight')next.click()
}
const params=new URLSearchParams(location.search)
function track(event,serie){
  const attribution={}
  for(const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','fbclid']){
    if(params.has(key))attribution[key]=params.get(key)
  }
  window.dataLayer=window.dataLayer||[]
  window.dataLayer.push({event,serie,...attribution})
}
document.querySelectorAll('[data-stage]').forEach(link=>link.addEventListener('click',()=>track('whatsapp_click',link.dataset.stage)))
const form=$('form')
form.telefone.oninput=e=>{
  const digits=e.target.value.replace(/\D/g,'').slice(0,11)
  e.target.value=digits.replace(/^(\d{2})(\d+)/,'($1) $2').replace(/(\d{4,5})(\d{4})$/,'$1-$2')
}
form.onsubmit=e=>{
  e.preventDefault()
  const f=Object.fromEntries(new FormData(form))
  const url=new URL($('.hero .btn').href)
  url.searchParams.set('text',url.searchParams.get('text')+' '+f.serie+'\nResponsável: '+f.nome+'\nWhatsApp: '+f.telefone+'\nTurno: '+f.turno+'\nBairro: '+f.bairro)
  track('visita_whatsapp',f.serie)
  window.open(url.href,'_blank','noopener')
}

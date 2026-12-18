import {readFileSync} from 'node:fs'
export const t=JSON.parse(readFileSync('conteudo.json'))
const icons=JSON.parse(readFileSync('assets/icons.json'))
export const icon=k=>'<span class="icon" aria-hidden="true">'+icons[k]+'</span>'
export const img=(src,alt,loading='lazy')=>`<img src="../assets/${src}.webp" alt="${alt}" loading="${loading}">`
export const logos=(suffix='')=>`<a class="logos" href="#inicio">${img('marca'+suffix,'Colégio Santa Clara','eager')}${img('agir'+suffix,'Agir Educação','eager')}</a>`
export const message='Olá! Vim pelo site e quero agendar uma visita ao Colégio Santa Clara. Série de interesse:'
export const wa=(label=t[7],stage='',cls='btn')=>`<a class="${cls}" aria-label="${label}" data-stage="${stage}" target="_blank" rel="noopener" href="https://wa.me/5562981850031?text=${encodeURIComponent(message+(stage?' '+stage:''))}">${icon('wa')}<span>${label}</span></a>`
export const head=n=>`<span class="tag">${t[n]}</span><h2>${t[n+1]}</h2><p>${t[n+2]}</p>`
export const split=(id,n,media,cls='',more='',cta=wa())=>`<section id="${id}" class="${cls}"><div class="wrap split"><div class="copy">${head(n)}${more}${cta}</div><div class="media">${media}</div></div></section>`
export const stages=[12,16,20,24].map((n,i)=>`<article>${img(['fundamental','laboratorio','infantil','estudo'][i],['Alunos em atividade na sala','Experiência no laboratório','Sala da Educação Infantil','Aluno durante a aula'][i])}<div><h3>${t[n]}</h3><p>${t[n+1]}</p>${wa(t[n+3],t[n],'link')}</div></article>`).join('')
export const gallery=['capela','biblioteca','informatica','quadra',''].map((s,i)=>`<button class="tile" type="button">${s?img(s,''):icon('waves')}<strong>${t[45+i]}</strong></button>`).join('')
export const activities='bot chess-knight book-open waves footprints guitar sprout cooking-pot'.split(' ').map((s,i)=>`<li>${icon(s)}${t[63+i]}</li>`).join('')
export const faq=[96,98,100,102,104,106].map(n=>`<details name="faq"><summary>${t[n]}</summary><p>${t[n+1]||'<mark>A confirmar</mark>'}</p></details>`).join('')
export const form=`<form><h3>${t[117]}</h3><p>${t[118]}</p>
<label>${t[121]}<input required name="nome" autocomplete="name" maxlength="90" pattern=".*\\S.*"></label>
<label>${t[122]}<input required name="telefone" type="tel" autocomplete="tel-national" maxlength="15" placeholder="(62) 99999-9999" pattern="[(][0-9]{2}[)] [0-9]{4,5}-[0-9]{4}"></label>
<label>${t[123]}<select name="serie" required><option value="">Selecione</option>${[t[20],...Array.from({length:9},(_,i)=>(i+1)+'º ano'),t[16]].map(s=>'<option>'+s+'</option>').join('')}</select></label>
<label>${t[124]}<select name="turno" required><option value="">Selecione</option><option>Manhã</option><option>Tarde</option><option>Sem preferência</option></select></label>
<label>${t[125]}<input required name="bairro" maxlength="80" pattern=".*\\S.*"></label>
<button class="btn">${icon('wa')}${t[127]}</button></form>`

import {writeFileSync} from 'node:fs'
import {t,icon,img,logos,wa,head,split,stages,gallery,activities,faq,form} from './layout-v2.mjs'
const address=encodeURIComponent('Colégio Santa Clara, Rua José Hermano, 920, Campinas, Goiânia, GO')
const medium=wa(t[40],t[16])
// Ativar somente com o texto e as datas aprovados por escrito.
const janeiro=null
const html=`<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${t[3]} | Goiânia</title><meta name="description" content="${t[4]}">
<link rel="preload" href="../assets/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/v2.css?v=1"><script defer src="../assets/main.js"></script></head>
<body id="inicio"><header><div class="wrap">${logos()}<nav id="menu"><a href="#etapas">${t[8]}</a><a href="#estrutura">${t[41]}</a><a href="#rotina">${t[59]}</a><a href="#duvidas">Dúvidas</a><a href="#visita">Contato</a></nav>${wa()}<button id="toggle" aria-label="Menu" aria-expanded="false" aria-controls="menu">${icon('menu')}</button></div></header>
<main><section class="hero dark"><div class="wrap"><div class="copy">
<span class="tag">${t[3]}</span><h1>${t[4].replace('escola centenária','<em>escola centenária</em>')}</h1><p>${t[5]}</p>${wa()}</div></div>
<picture><source media="(max-width:680px)" srcset="../assets/patio-sm.webp"><img src="../assets/patio.webp" fetchpriority="high" alt="Alunos reunidos no pátio do Colégio Santa Clara"></picture>
<svg class="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path fill="white" d="M0 16Q285 104 740 48T1440 42V80H0Z"/></svg></section>
<section id="etapas"><div class="wrap center">${head(8)}<div class="cards">${stages}</div></div></section>
${split('conquistas',29,`<div class="award" aria-hidden="true">${icon('trophy')}<b>FIRA Brasil</b>2026</div>`,'dark reverse')}
${split('medio',36,img('medio','Estudante em atividade prática no laboratório'),'portrait','',medium)}
<section id="estrutura" class="tint"><div class="wrap center">${head(41)}<div class="gallery">${gallery}</div>${wa()}</div></section>
<dialog aria-label="Galeria do colégio"><button aria-label="Fechar">${icon('x')}</button><button aria-label="Anterior">${icon('chevron-left')}</button><figure></figure><button aria-label="Próxima">${icon('chevron-right')}</button></dialog>
${split('historia',52,img('historia','Alunos na capela do colégio'),'reverse portrait','<p>'+t[55]+'</p>')}
${split('rotina',59,img('cozinha','Alunos na cozinha do colégio'),'tint portrait',`<ul>${activities}</ul><mark>Atividades de 2027 a confirmar</mark><p><strong>${t[71]}</strong></p>`)}
${split('inclusao',75,img('grupo','Grupo de estudantes do Santa Clara'),'reverse')}
${split('gestao',81,img('escola','Pátio e prédio do colégio'),'dark','','')}
${janeiro?`<section class="center wrap"><span class="tag">Matrículas 2027</span><h2>Condição especial de janeiro</h2><p>${janeiro}</p>${wa('Consultar condição pelo WhatsApp')}</section>`:''}
${split('familias',89,'<video controls playsinline preload="none" poster="../assets/familias.webp" src="../assets/familias.mp4" aria-label="Depoimento das famílias"></video>','reverse','', '')}
<section class="tint" id="duvidas"><div class="wrap center">${head(93)}<div class="faq">${faq}</div></div></section>
<section class="dark" id="visita"><div class="wrap split"><div class="copy">${head(108)}<p>${icon('map-pin')} ${t[111]}</p>${wa()}
<iframe loading="lazy" title="Mapa do Colégio Santa Clara" src="https://maps.google.com/maps?q=${address}&amp;z=16&amp;output=embed"></iframe><a class="route" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&amp;destination=${address}">${t[116]}${icon('arrow-right')}</a></div>${form}</div></section></main>
<footer><div class="wrap">${logos('-branca')}<div>${t[132]}<br>CNPJ <mark>A confirmar</mark><br>${t[134]}</div><div><a href="tel:+556232339751">(62) 3233-9751</a> · <a href="tel:+556232339951">(62) 3233-9951</a><br><a href="mailto:${t[136]}">${t[136]}</a></div></div><div class="wrap credit"><a href="https://3ads.com.br">Desenvolvido por <b>3ADS</b></a></div></footer>
${wa('Agendar visita pelo WhatsApp','','float')}</body></html>`
writeFileSync('matriculas-2027/index.html',html)
writeFileSync('index.html',`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=matriculas-2027/"><title>${t[3]}</title><a href="matriculas-2027/">${t[3]}</a></html>`)

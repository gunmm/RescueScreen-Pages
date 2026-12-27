// All languages and guide links remain available without scripting.
const menus=[...document.querySelectorAll('.languages')]
const links=[...menus[0].querySelectorAll('a')]
const current=document.documentElement.lang
const storageKey='handheld-led-language-choice'
function remember(){
try { localStorage.setItem(storageKey,'1') } catch {}
}
for(const menu of menus){
menu.addEventListener('toggle',()=>{
if(menu.open) menus.filter(other=>other!==menu).forEach(other=>other.open=false)
})
menu.addEventListener('keydown',e=>{
if(e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}
})
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',remember))
}
document.addEventListener('click',e=>menus.forEach(menu=>{
if(!menu.contains(e.target)) menu.open=false
}))
function suggest(){
try { if(localStorage.getItem(storageKey)) return } catch {}
const tag=navigator.language.toLowerCase()
const preferred=tag.startsWith('zh') ? (/hant|tw|hk|mo/.test(tag)?'zh-Hant':'zh-Hans')
: tag.startsWith('pt')?'pt-BR':tag.split('-')[0]
const next=links.find(a=>a.lang===preferred)
if(!next || next.lang===current)return
const box=document.createElement('div')
box.className='language-hint'
box.lang=next.lang
const link=document.createElement('a')
link.href=next.href
link.textContent=next.dataset.offer+' · '+next.textContent
link.onclick=remember
const close=document.createElement('button')
close.textContent='×'
close.setAttribute('aria-label',next.dataset.close)
close.onclick=()=>{remember();box.remove()}
box.append(link,close)
document.querySelector('header').after(box)
}
suggest()
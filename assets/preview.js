const preview=document.querySelector('.demo')
const choices=preview.querySelectorAll('button')
choices.forEach((button,index)=>button.addEventListener('click',()=>{
preview.dataset.mode=index
preview.querySelector('.message').textContent=button.dataset.text
choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
}))
function showSupport(){
if(location.hash==='#support') document.querySelector('#support').open=true
}
window.addEventListener('hashchange',showSupport)
showSupport()
const byId=id=>document.getElementById(id)
const sets={}
for(const group of document.querySelectorAll('[data-setting]')){
const key=group.dataset.setting
const buttons=[...group.children]
sets[key]=index=>{
buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
if(key==='fx') letters.dataset.fx=index
if(key==='bg') board.dataset.bg=index
if(key==='category') tiles.forEach((tile,i)=>{
tile.hidden=index===0 ? i>=6 : index!==6 && +tile.dataset.category!==index
})
if(key==='sticker') [...decal.children].forEach((child,i)=>child.hidden=i!==index)
}
buttons.forEach((button,i)=>button.addEventListener('click',()=>sets[key](i)))
}
const board=byId('board'),letters=board.querySelector('.letters'),decal=byId('decal')
const tiles=[...document.querySelectorAll('.tile')]
const english=document.documentElement.lang==='en'
const words=byId('words')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let running=false
function update(){
letters.textContent=words.value || '　'
letters.dataset.rainbow=byId('rainbow').checked
letters.style.fontWeight=byId('heavy').checked?'800':'400'
board.style.setProperty('--ink',byId('tint').value)
board.style.setProperty('--speed',15-byId('pace').value*1.18+'s')
board.classList.toggle('moving',running)
const size=+byId('scale').value
letters.style.fontSize=size+'cqw'
if(!running && letters.offsetWidth>board.clientWidth*.92){
letters.style.fontSize=size*board.clientWidth*.92/letters.offsetWidth+'cqw'
}
byId('motion').setAttribute('aria-pressed',running)
byId('motion').textContent=running?(english?'Center text':'暂停居中'):(english?'Scroll text':'滚动播放')
}
function freeze(state){
board.classList.toggle('still',state)
byId('freeze').setAttribute('aria-pressed',state)
byId('freeze').textContent=state?(english?'Play effects':'开启动效'):(english?'Pause effects':'暂停动效')
}
byId('freeze').onclick=()=>freeze(!board.classList.contains('still'))
byId('motion').onclick=()=>{running=!running;update()}
byId('reset').onclick=()=>{
document.querySelectorAll('#effects input').forEach(el=>{
if(el.type==='checkbox') el.checked=el.defaultChecked
else el.value=el.defaultValue
})
sets.fx(1);sets.bg(1);running=false;freeze(reduced.matches);update()
}
byId('tint').oninput=()=>{byId('rainbow').checked=false}
for(const input of document.querySelectorAll('#effects input')) input.addEventListener('input',update)
for(const tile of tiles) tile.addEventListener('click',()=>{
const {style,background,ink,rainbow}=tile.dataset
sets.fx(+style);sets.bg(+background)
words.value=tile.querySelector('.letters').textContent
byId('tint').value=ink
byId('rainbow').checked=rainbow==='true'
byId('heavy').checked=true
byId('scale').value=17
running=false; update()
board.focus({preventScroll:true})
byId('effects').scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
})
sets.category(0)
freeze(reduced.matches)
update()
new ResizeObserver(update).observe(board)
const canvas=decal.parentElement
let x=.18,y=.5,drag=null
function pose(){
const width=+byId('zoom').value
const edge=Math.min(.48,width/200)
x=Math.max(edge,Math.min(1-edge,x))
y=Math.max(edge*2,Math.min(1-edge*2,y))
Object.assign(decal.style,{left:x*100+'%',top:y*100+'%',width:width+'%',fontSize:(width*.8)+'cqw',
opacity:+byId('alpha').value/100,zIndex:byId('above').checked?3:1,
transform:'translate(-50%,-50%) rotate('+byId('turn').value+'deg)'})
}
document.querySelectorAll('#custom input').forEach(el=>el.oninput=pose)
decal.onpointerdown=e=>{
if(!e.isPrimary || e.button!==0) return
decal.setPointerCapture(e.pointerId)
drag={id:e.pointerId,x,y,px:e.clientX,py:e.clientY}
}
decal.onpointermove=e=>{
if(!drag || drag.id!==e.pointerId) return
x=drag.x+(e.clientX-drag.px)/canvas.clientWidth
y=drag.y+(e.clientY-drag.py)/canvas.clientHeight
pose()
}
decal.onlostpointercapture=()=>{drag=null}
decal.onkeydown=e=>{
const step={ArrowLeft:[-.03,0],ArrowRight:[.03,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[e.key]
if(!step)return
e.preventDefault();x+=step[0];y+=step[1];pose()
}
pose()
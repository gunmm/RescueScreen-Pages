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
const btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
document.querySelectorAll('.filters .btn').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filters .btn').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  document.querySelectorAll('.item[data-cat]').forEach(i=>{i.hidden=b.dataset.f!=='all'&&i.dataset.cat!==b.dataset.f})}));
const f=document.getElementById('contactForm');
if(f)f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
  const set=(id,m)=>{document.getElementById(id+'Err').textContent=m;if(m)ok=false};
  set('name',f.name.value.trim().length<2?'Enter your name.':'');
  set('email',/^\S+@\S+\.\S+$/.test(f.email.value)?'':'Enter a valid email address.');
  set('message',f.message.value.trim().length<10?'Write at least 10 characters.':'');
  if(ok){document.getElementById('sent').style.display='block';f.reset()}});

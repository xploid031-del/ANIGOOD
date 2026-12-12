
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});}
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const form=document.querySelector('#applicationForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const message=`Заявка в ANIMA CUT / ANIGOOD\nИмя/ник: ${d.get('name')}\nВозраст: ${d.get('age')}\nНаправление: ${d.get('role')}\nПортфолио: ${d.get('portfolio')||'не указано'}\nО себе: ${d.get('about')}`;const blob=new Blob([message],{type:'text/plain'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='ANIGOOD-application.txt';a.click();URL.revokeObjectURL(url);window.open('https://discord.gg/rdAdKfC3u8','_blank','noopener');const hint=form.querySelector('.form-hint');if(hint)hint.textContent='Заявка сохранена в TXT. Открылся Discord — отправь файл команде.';});}

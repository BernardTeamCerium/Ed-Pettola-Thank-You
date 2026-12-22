const video=document.querySelector('video'),play=document.querySelector('.play');
video.controls=false;play.hidden=false;
play.onclick=()=>{video.play();video.focus()};
video.onplay=()=>{video.controls=true;play.hidden=true};
const copy=['At the beach with my family, out on the golf course, or cheering on our Philly teams. If you’re a Philly fan too, we’ll have plenty to talk about.',
 'I’m from Bucks County, and I studied at Temple University’s Fox School of Business. I’ve been doing this work for more than 18 years, and I’m still close to home.',
 'Listening first. I’d rather understand what matters to you than rush to the numbers, and I build relationships that are meant to last.'];
const btns=[...document.querySelectorAll('.topics button')],story=document.querySelector('.story'),pics=document.querySelectorAll('.photos img');
function pick(i,anim){btns.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));pics.forEach((p,j)=>p.classList.toggle('on',i===j));
 btns[i].after(story);story.firstChild.textContent=copy[i];
 if(anim){story.classList.remove('swap');void story.offsetWidth;story.classList.add('swap')}}
btns.forEach((b,i)=>b.onclick=()=>pick(i,true));pick(0);

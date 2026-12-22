// Autoplay on load. Most browsers only allow this without sound, so fall back
// to muted with a "Tap for sound" button, then to a plain play button.
const video = document.querySelector('video');
const play = document.querySelector('.play');
const label = play.querySelector('span');

function showButton(text, muted) {
  label.textContent = text;
  play.classList.toggle('muted', muted);
  video.controls = muted;
  play.hidden = false;
}

play.addEventListener('click', () => {
  if (video.muted) video.currentTime = 0;
  video.muted = false;
  video.play();
  video.focus();
});
// Also covers visitors who use the video's own controls instead of the button.
function hideWhenAudible() {
  if (!video.muted && !video.paused) {
    video.controls = true;
    play.hidden = true;
  }
}
video.addEventListener('playing', hideWhenAudible);
video.addEventListener('volumechange', hideWhenAudible);

async function autoplay() {
  try {
    await video.play();
  } catch {
    video.muted = true;
    try {
      await video.play();
      if (video.muted) showButton('Tap for sound', true);
    } catch {
      video.muted = false;
      showButton('Play my message', false);
    }
  }
}
autoplay();

const copy=['At the beach with my family, out on the golf course, or cheering on our Philly teams. If you’re a Philly fan too, we’ll have plenty to talk about.',
 'I’m from Bucks County, and I studied at Temple University’s Fox School of Business. I’ve been doing this work for more than 18 years, and I’m still close to home.',
 'Listening first. I’d rather understand what matters to you than rush to the numbers, and I build relationships that are meant to last.'];
const btns=[...document.querySelectorAll('.topics button')],story=document.querySelector('.story'),pics=document.querySelectorAll('.photos img');
function pick(i,anim){btns.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));pics.forEach((p,j)=>p.classList.toggle('on',i===j));
 btns[i].after(story);story.firstChild.textContent=copy[i];
 if(anim){story.classList.remove('swap');void story.offsetWidth;story.classList.add('swap')}}
btns.forEach((b,i)=>b.onclick=()=>pick(i,true));pick(0);

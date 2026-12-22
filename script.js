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

// "Tell Me About You": pick a question, answer it on the page. Notes go to Ed by
// email through FormSubmit, the service edwardpettola.com already uses.
const asks = document.querySelector('.asks');
const form = document.querySelector('.note-form');
const failed = form.querySelector('.failed');
const sent = document.querySelector('.sent');
const send = form.querySelector('[type=submit]');

asks.addEventListener('click', (event) => {
  const card = event.target.closest('button');
  if (!card) return;
  const question = card.querySelector('.q').textContent;
  asks.classList.add('chosen');
  asks.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === card));
  document.querySelector('#note-question').textContent = question;
  form.elements.question.value = question;
  sent.textContent = '';
  failed.hidden = true;
  form.hidden = false;
  form.elements.message.focus({ preventScroll: true });
  form.scrollIntoView({ block: 'center' });
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (send.disabled) return;
  failed.hidden = true;
  send.disabled = true;
  send.textContent = 'Sending…';
  try {
    const response = await fetch(form.action.replace('.co/', '.co/ajax/'), {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
      signal: AbortSignal.timeout(20000),
    });
    const result = await response.json();
    // FormSubmit answers 200 with success "false" until the address is activated.
    if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
    form.reset();
    form.hidden = true;
    sent.textContent = 'Thank you. Your note is on its way to me.';
    sent.focus();
  } catch (error) {
    console.warn('Note not sent:', error);
    const { question, message, name } = form.elements;
    failed.querySelector('a').href = 'mailto:epettola@alliedelite.com?subject=' +
      encodeURIComponent(question.value) + '&body=' + encodeURIComponent(message.value + '\n\n' + name.value);
    failed.hidden = false;
  } finally {
    send.disabled = false;
    send.textContent = 'Send my note';
  }
});

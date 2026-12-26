const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const screens = ['welcome', 'question', 'letter', 'memories', 'gallery', 'final'];
function go(id) { screens.forEach(x => $('#' + x).classList.toggle('active', x === id)); window.scrollTo({ top: 0, behavior: 'smooth' }); }

// Music files are bundled locally, so the site works offline after download.
const songs = {
    pardesiya: { name: 'Pardesiya', theme: 'pardesiya', file: 'assets/audio/Pardesiya (Film Version) Sidharth M, Janhvi K Param SundariSachin-Jigar, Sonu,Krishnakali,Amitabh.mp3' },
    sitaare: { name: 'Sitaare', theme: 'sitaare', file: 'assets/audio/Sitaare (From ikkis) - Arijit Singh (Lyrics)  7clouds Hindi.mp3' },
    baby: { name: 'Be My Baby', theme: 'baby', file: 'assets/audio/The Ronettes - Be My Baby (Official Audio).mp3' }
};
const audio = $('#audio'); let currentSong = 'pardesiya'; let isPlaying = false;
function chooseSong(key, autoplay = false) { currentSong = key; const song = songs[key]; document.body.dataset.theme = song.theme; audio.src = song.file; $('#trackName').textContent = song.name; $$('.song-choice').forEach(b => b.classList.toggle('selected', b.dataset.song === key)); if (autoplay) { audio.play().then(() => { isPlaying = true; $('#playBtn').textContent = 'Ⅱ'; $('#playStatus').textContent = 'Now playing for us' }).catch(() => { }); } else if (isPlaying) { audio.play().catch(() => { }); } }
$$('.song-choice').forEach(b => b.addEventListener('click', () => chooseSong(b.dataset.song, true)));
$('#playBtn').addEventListener('click', () => { if (!audio.src) chooseSong(currentSong); if (audio.paused) { audio.play().then(() => { isPlaying = true; $('#playBtn').textContent = 'Ⅱ'; $('#playStatus').textContent = 'Now playing for us' }).catch(() => { }); } else { audio.pause(); isPlaying = false; $('#playBtn').textContent = '▶'; } });
const musicDrawer = $('#musicDrawer');
function setMusicDrawer(open) { musicDrawer.classList.toggle('open', open); musicDrawer.setAttribute('aria-hidden', String(!open)); $('#musicToggle').setAttribute('aria-expanded', String(open)); }
$('#musicToggle').addEventListener('click', () => setMusicDrawer(!musicDrawer.classList.contains('open'))); $('#closeMusic').addEventListener('click', () => setMusicDrawer(false));
document.addEventListener('click', e => { if (musicDrawer.classList.contains('open') && !musicDrawer.contains(e.target) && !$('#musicToggle').contains(e.target)) setMusicDrawer(false); }); document.addEventListener('keydown', e => { if (e.key === 'Escape') setMusicDrawer(false); });
$('#volume').addEventListener('input', e => audio.volume = Number(e.target.value)); audio.volume = .7;
audio.addEventListener('ended', () => { isPlaying = false; $('#playBtn').textContent = '▶'; $('#playStatus').textContent = 'Our little soundtrack' });

const wrongMessages = [
    "Oopsieee! That's not our little secret, honey! 🙈", "Almost there, my favourite human! Try again. 💗", "Hehe! My heart knows you, but the password doesn't! 🥺", "Not quite, princess! One more try. 💞", "A tiny miss, babyy! Give it another go. 😚", "The secret is hiding from you! 🙈❤️", "Wrong key, right girl. Try again! 💗", "My heart is open, but this little lock is picky! 🫠", "Soniaaa, you know this one! I believe in you! 🥹", "Awww, not that one! Sending you a clue-shaped hug. 🫂", "One more try, my sunshine! ☀️", "The password fairy says: almost! 🧚‍♀️", "Nopeee, but you are still my favourite answer. 💕", "Try again, cutie patootie! 😚", "This lock wants our special secret! 🔐", "A little typo, maybe? You got this! 💗", "Hehe, the surprise is getting shy! 🙈", "Not yet, my love. The next page is waiting! 🌷", "Your key is close, I can feel it! 🫶", "Wrong password, unlimited kisses anyway! 😘"
]; let msgIndex = -1;
$('#passwordForm').addEventListener('submit', e => { e.preventDefault(); const value = $('#password').value.trim(); if (value.toLowerCase() === 'soniforever') { $('#wrongMessage').textContent = ''; go('question'); audio.play().then(() => { isPlaying = true; $('#playBtn').textContent = 'Ⅱ'; $('#playStatus').textContent = 'Now playing for us' }).catch(() => { }); } else { msgIndex = (msgIndex + 1) % wrongMessages.length; $('#wrongMessage').textContent = wrongMessages[msgIndex]; $('#password').select(); } });
$('#revealPass').addEventListener('click', () => { $('#password').type = $('#password').type === 'password' ? 'text' : 'password' });

$('#yesBtn').addEventListener('click', () => go('letter'));
const noBtn = $('#noBtn');
const answerArea = noBtn.parentElement;
function dodgeNo(pointerX = null, pointerY = null) {
    const area = answerArea.getBoundingClientRect();
    const w = noBtn.offsetWidth, h = noBtn.offsetHeight;
    const pad = 8, maxX = Math.max(pad, area.width - w - pad), maxY = Math.max(pad, area.height - h - pad);
    let best = null, bestDistance = -1;
    // Pick a new location well away from the pointer so it cannot be chased easily.
    for (let i = 0; i < 24; i++) {
        const x = pad + Math.random() * (maxX - pad), y = pad + Math.random() * (maxY - pad);
        const cx = area.left + x + w / 2, cy = area.top + y + h / 2;
        const d = pointerX === null ? Math.random() * 1000 : Math.hypot(cx - pointerX, cy - pointerY);
        if (d > bestDistance) { bestDistance = d; best = { x, y }; }
    }
    noBtn.style.left = best.x + 'px'; noBtn.style.top = best.y + 'px';
}
noBtn.addEventListener('pointerenter', e => dodgeNo(e.clientX, e.clientY));
noBtn.addEventListener('pointerdown', e => { e.preventDefault(); dodgeNo(e.clientX, e.clientY) });
answerArea.addEventListener('pointermove', e => {
    if (!$('#question').classList.contains('active')) return;
    const r = noBtn.getBoundingClientRect();
    if (Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < 105) dodgeNo(e.clientX, e.clientY);
});
noBtn.addEventListener('touchstart', e => { e.preventDefault(); const t = e.touches[0]; dodgeNo(t.clientX, t.clientY) }, { passive: false });
noBtn.addEventListener('focus', () => dodgeNo());
noBtn.addEventListener('click', e => { e.preventDefault(); dodgeNo(e.clientX, e.clientY) });

$('#openLetter').addEventListener('click', () => { $('#letterPaper').classList.remove('hidden'); $('#openLetter').classList.add('hidden'); $('#toMemories').classList.remove('hidden'); setTimeout(() => $('#letterPaper').scrollIntoView({ behavior: 'smooth', block: 'start' }), 100) });
$('#toMemories').addEventListener('click', () => go('memories')); $('#toGallery').addEventListener('click', () => go('gallery')); $('#toFinal').addEventListener('click', () => go('final')); $('#replay').addEventListener('click', () => go('welcome'));

const galleryPhotos = [
    ['1000183716.jpg', 'A little moment, a forever memory.'], ['1000183718.jpg', 'Somewhere in our little world.'], ['1000183722.jpg', 'The smiles I want to keep.'], ['1000183724.jpg', 'Us, just being us.'], ['1000183761.jpg', 'A day I wish I could replay.'], ['1000185194.jpg', 'A favourite frame of ours.'], ['1000185200.jpg', 'A beautiful day together.'], ['1000185505.jpg', 'The view is better with you.'], ['1000185509.jpg', 'A little piece of happiness.'], ['1000185511.jpg', 'My favourite person, always.'], ['1000187081.jpg', 'A memory wrapped in sunshine.'], ['1000187088.jpg', 'Every picture says I love you.'], ['1000187096.jpg', 'One more reason to smile.'], ['1000187032.jpg', 'Close to you is my favourite place.'], ['1000187043.jpg', 'A moment worth keeping.'], ['1000187046.jpg', 'A little adventure together.'], ['1000187485.jpg', 'Your smile, my favourite view.'], ['1000187488.jpg', 'More memories, please.'], ['1000187497.jpg', 'The world feels softer with you.'], ['1000187518.jpg', 'And I would choose this again.'], ['1000187533.jpg', 'Just us and a thousand feelings.'], ['1000187536.jpg', 'A hundred days of little wonders.'], ['1000191063.jpg', 'Dressed up, glowing, together.'], ['1000191069.jpg', 'A special day in our story.'], ['1000191071.jpg', 'One of my favourite chapters.'], ['1000191692.jpg', 'A tiny snapshot of our happiness.'], ['1000192856.jpg', 'My girl, my whole heart.']
];
const grid = $('#galleryGrid'); galleryPhotos.forEach(([file, caption], i) => { const card = document.createElement('button'); card.className = 'gallery-photo'; card.style.setProperty('--tilt', `${(i % 5 - 2) * .7}deg`); card.innerHTML = `<img src="assets/images/${file}" alt="Couple memory ${i + 1}" loading="lazy"><span>${caption}</span>`; card.addEventListener('click', () => openLightbox(`assets/images/${file}`, caption)); grid.appendChild(card) });
const lightbox = $('#lightbox'); function openLightbox(src, caption) { $('#lightboxImg').src = src; $('#lightboxCaption').textContent = caption; lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false') } function closeLightbox() { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true') } $('#closeLightbox').addEventListener('click', closeLightbox); lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox() }); document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox() });

// Gentle floating hearts; intentionally subtle so the photos and words stay central.
const heartLayer = $('#hearts'); function addHeart() { const h = document.createElement('span'); h.className = 'float-heart'; h.textContent = Math.random() > .5 ? '♡' : '♥'; h.style.left = (Math.random() * 100) + '%'; h.style.setProperty('--duration', (12 + Math.random() * 12) + 's'); h.style.setProperty('--size', (10 + Math.random() * 14) + 'px'); heartLayer.appendChild(h); setTimeout(() => h.remove(), 25000) } setInterval(addHeart, 1700); for (let i = 0; i < 5; i++)setTimeout(addHeart, i * 700);
chooseSong('pardesiya');

function bukaKado() {
const card1 = document.getElementById('card1');
const sections = document.querySelectorAll('.fullscreen-sec');
const body = document.body;
const backsound = document.getElementById('backsound-web');

card1.classList.add('fade-out-up');

setTimeout(() => {
    card1.classList.add('hidden');
    
    sections.forEach(sec => {
        if(sec.id !== 'card1') {
            sec.classList.remove('hidden');
        }
    });

    body.classList.add('scroll-active');
    startHeartInterval();

    if (backsound) {
        backsound.play().catch(error => {
            console.log("Audio diblokir browser sebelum ada interaksi:", error);
        });
    }
}, 800); 
}
document.addEventListener("DOMContentLoaded", function() {
const vids = document.getElementById('video-ultah');
const bgMusic = document.getElementById('backsound-web');
if (vids && bgMusic) {
    vids.addEventListener('play', function() {
        bgMusic.pause();
    });

    vids.addEventListener('pause', function() {
        bgMusic.play();
    });
    
    vids.addEventListener('ended', function() {
        bgMusic.play();
    });
}
});
function createHeart() {
const heart = document.createElement('div');
heart.classList.add('heart');
heart.innerHTML = '❤️';
heart.style.left = Math.random() * 100 + 'vw';
heart.style.animationDuration = Math.random() * 2 + 3 + 's';
document.body.appendChild(heart);  
setTimeout(() => {
    heart.remove();
}, 5000);
}
function startHeartInterval() {
setInterval(createHeart, 400);
}

function backToTop() {
    const wrapper = document.getElementById('main-wrapper') || document.body;
    
    // Scroll mulus langsung balik mentok ke atas
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    
    // Opsi cadangan jika scroll-snap mengunci di bodi wrapper
    if(wrapper) {
        wrapper.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}
const friendshipPhotos = ["./IMG_0672.jpg", "./IMG_2040.JPG", "./IMG_8225.jpg"];
const colors = ['#fd79a8', '#74b9ff', '#55efc4'];

// 1. Microphone Logic
const flame = document.getElementById("flame");
const statusText = document.getElementById("status-text");

async function startMic() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const audioContext = new AudioContext();
        const analyser = audioContext.createAnalyser();
        const mic = audioContext.createMediaStreamSource(stream);
        mic.connect(analyser);
        analyser.fftSize = 256;
        const data = new Uint8Array(analyser.frequencyBinCount);

        function checkBlow() {
            analyser.getByteFrequencyData(data);
            let volume = data.reduce((a, b) => a + b) / data.length;
            if (volume > 20) {
                flame.classList.add("off");
                statusText.innerText = "Wish Granted! 🎂";
            } else {
                flame.classList.remove("off");
            }
            requestAnimationFrame(checkBlow);
        }
        checkBlow();
        statusText.innerText = "Listening... Blow the candle! 🌬️";
    } catch (err) {
        statusText.innerText = "Mic access required! 🎤";
    }
}
window.addEventListener('click', startMic, { once: true });

// 2. Confetti
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let pieces = Array.from({ length: 80 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 6 + 4,
    speed: Math.random() * 2 + 1,
    color: `hsl(${Math.random() * 360}, 80%, 60%)`
}));
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        p.y += p.speed;
        if (p.y > canvas.height) p.y = -20;
    });
    requestAnimationFrame(draw);
}
draw();

// 3. Memory Lane
document.getElementById('viewMemoriesBtn').addEventListener('click', () => {
    document.getElementById('memoryLane').style.display = 'flex';
    document.querySelector('.glass-card').style.display = 'none';
    const container = document.getElementById('balloon-container');
    container.innerHTML = '';
    friendshipPhotos.forEach((src, i) => {
        const item = document.createElement('div');
        item.className = 'memory-item';
        item.style.left = `${20 + (i * 25)}%`;
        item.style.animationDelay = `${i * 3}s`;
        item.innerHTML = `
            <div class="balloon-part" style="background:${colors[i%3]}"></div>
            <div class="polaroid-part"><img src="${src}"></div>
        `;
        container.appendChild(item);
    });
});

document.getElementById('closeMemoriesBtn').addEventListener('click', () => {
    document.getElementById('memoryLane').style.display = 'none';
    document.querySelector('.glass-card').style.display = 'block';
});

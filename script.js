// A. 打字機效果
const slogan = "在洋流的盡頭，等候靈魂的餘波。";
let i = 0;
function typeWriter() {
    if (i < slogan.length) {
        document.getElementById("typewriter").innerHTML += slogan.charAt(i);
        i++;
        setTimeout(typeWriter, 150);
    }
}

// B. 倒數計時器
const targetDate = new Date("May 1, 2026 00:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const diff = targetDate - now;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = d;
    document.getElementById("hours").innerText = h;
    document.getElementById("minutes").innerText = m;
    document.getElementById("seconds").innerText = s;
}, 1000);

// 在開場動畫結束後啟動打字機
window.addEventListener('load', () => {
    setTimeout(typeWriter, 3500); 
});
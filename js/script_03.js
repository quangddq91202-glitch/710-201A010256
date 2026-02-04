let countdown;
const display = document.getElementById('timerDisplay');
const startBtn = document.getElementById('startBtn');
const modal = document.getElementById('alertModal');

let totalSeconds = 10 * 60; // 10 phút đổi ra giây

function startTimer() {
    startBtn.disabled = true; // Chặn bấm nhiều lần
    startBtn.style.opacity = "0.5";

    countdown = setInterval(() => {
        totalSeconds--;

        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        // Định dạng MM:SS (thêm số 0 ở trước nếu < 10)
        display.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        // Thêm animation khi dưới 1 phút (60 giây)
        if (totalSeconds < 60) {
            display.classList.add('warning');
        }

        // Khi hết thời gian
        if (totalSeconds <= 0) {
            clearInterval(countdown);
            modal.style.display = 'flex'; // Hiện thông báo
        }
    }, 1000);
}

startBtn.addEventListener('click', startTimer);
const date = document.querySelector('.date');
const clock = document.querySelector('.clock');

function updateClock() {
    const now = new Date();

    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    const weekdays = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

    const dayOfWeek = weekdays[now.getDay()];
    const DD = String(now.getDate()).padStart(2, '0');
    const MM = String(now.getMonth() + 1).padStart(2, '0');
    const YYYY = now.getFullYear();

    clock.textContent = `${hh}:${mm}`;
    date.textContent = `${dayOfWeek}, ${DD}-${MM}-${YYYY}`;
}
updateClock(); // Init
setInterval(updateClock, 1000); // Interval for update clock, interval time 1s


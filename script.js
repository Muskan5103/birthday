let countdownInterval;

function startCountdown() {
  const eventName = document.getElementById("event-name").value;
  const eventDate = document.getElementById("event-date").value;
  const countdownSection = document.getElementById("countdown-section");

  if (!eventName || !eventDate) {
    alert("Please enter both event name and date!");
    return;
  }

  const eventTitle = document.getElementById("event-title");
  eventTitle.textContent = eventName;

  const targetDate = new Date(eventDate + "T00:00:00");

  clearInterval(countdownInterval); // Clear any existing countdown
  countdownSection.classList.remove("hidden");

  countdownInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;

    if (distance < 0) {
      clearInterval(countdownInterval);
      countdownSection.innerHTML = `<h2>🎊 The "${eventName}" event has started! 🎊</h2>`;
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
  }, 1000);
}

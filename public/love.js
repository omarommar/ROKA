const countdown = document.getElementById("countdown");
const endOfYear = new Date("2027-01-01T00:00:00+02:00").getTime();

function updateCountdown(){
  const remaining = endOfYear - Date.now();
  if(remaining <= 0){
    countdown.textContent = "بدأت سنة جديدة ♡";
    return;
  }
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  countdown.textContent = `${days} يوم · ${hours} ساعة · ${minutes} دقيقة · ${seconds} ثانية`;
}
updateCountdown();
setInterval(updateCountdown, 1000);

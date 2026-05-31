const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=47.3769&longitude=8.5417&current=temperature_2m,relative_humidity_2m,rain,weather_code';

const WEEKDAYS = ['Sunntig', 'Mäntig', 'Zistig', 'Mittwuch', 'Dunnstig', 'Friitig', 'Samschtig'];
const MONTHS   = ['Jan', 'Feb', 'März', 'Apr', 'Mai', 'Juni', 'Juli', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return `${WEEKDAYS[d.getDay()]}, ${d.getDate()}. ${MONTHS[d.getMonth()]}`;
}

function getWeatherIcon(code) {
  if (code === 0)  return 'img/sonnig.png';
  if (code <= 2)   return 'img/sonne_wolke_figma.png';
  if (code <= 48)  return 'img/bewoelkt.png';
  if (code <= 82)  return 'img/regen.png';
  if (code >= 95)  return 'img/gewitter.png';
  return 'img/sonne_wolke_figma.png';
}

async function loadWeather() {
  try {
    const res  = await fetch(API_URL);
    const data = await res.json();
    const c    = data.current;

    document.getElementById('temperature').textContent  = Math.round(c.temperature_2m);
    document.getElementById('humidity').textContent     = c.relative_humidity_2m;
    document.getElementById('rain').textContent         = c.rain;
    document.getElementById('current-date').textContent = formatDate(c.time);

    const icon = document.getElementById('weather-icon');
    if (icon) icon.src = getWeatherIcon(c.weather_code);
  } catch (err) {
    console.error('Wetterdaten konnten nicht geladen werden:', err);
  }
}

loadWeather();

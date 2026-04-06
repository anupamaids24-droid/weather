const API_KEY = '77790ef089ff492086361539262803';

async function loadWeather() {
  const input = document.getElementById('searchInput').value.trim();
  if (!input) { alert('Please enter a city name.'); return; }

  showLoading(true);

  try {
    const res = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(input)}&aqi=no`
    );
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error?.message || 'City not found.');
    }
    const data = await res.json();
    renderWeather(data);
  } catch (error) {
    alert(`Error: ${error.message}`);
  } finally {
    showLoading(false);
  }
}

function renderWeather(data) {
  const loc  = data.location;
  const curr = data.current;

  // Show weather panel, hide empty state
  document.getElementById('weatherDisplay').style.display = 'block';
  document.getElementById('emptyState').style.display = 'none';

  // --- Top card ---
  set('isDay',       curr.is_day ? '☀️ Daytime' : '🌙 Nighttime');
  set('cityName',    `${loc.name}, ${loc.country}`);
  set('region',      `${loc.region ? loc.region + ' · ' : ''}${loc.country}`);
  set('localtime',   `🕐 Local time: ${loc.localtime}`);
  set('timezone',    `🌐 ${loc.tz_id}`);
  set('condition',   curr.condition.text);
  set('lastUpdated', curr.last_updated);

  // --- Weather icon ---
  const iconEl = document.getElementById('weatherIcon');
  if (iconEl) {
    iconEl.innerHTML = `<img src="https:${curr.condition.icon}" alt="${curr.condition.text}" />`;
  }

  // --- Temperatures ---
  set('temperature', `${curr.temp_c}°`);
  set('tempF',       `${curr.temp_f}°F`);
  set('feelsLike',   `${curr.feelslike_c}°C`);
  set('feelsLikeF',  `${curr.feelslike_f}°F`);

  // --- Wind & Atmosphere ---
  set('humidity',    `${curr.humidity}%`);
  set('wind',        `${curr.wind_kph} km/h`);
  set('windGust',    `${curr.gust_kph} km/h`);
  set('windDir',     `${curr.wind_dir} (${curr.wind_degree}°)`);
  set('pressure',    `${curr.pressure_mb} mb`);
  set('visibility',  `${curr.vis_km} km`);

  // --- Sky & Precipitation ---
  set('cloud',       `${curr.cloud}%`);
  set('rainChance',  `${curr.precip_mm} mm`);
  set('dewpoint',    `${curr.dewpoint_c}°C`);
  set('uvIndex',     uvLabel(curr.uv));
  set('heatIndex',   `${curr.heatindex_c}°C`);
  set('windChill',   `${curr.windchill_c}°C`);

  // --- Location Details ---
  set('country',         loc.country);
  set('regionFull',      loc.region || '—');
  set('timezoneDetail',  loc.tz_id);
  set('coords',          `${loc.lat}°N, ${loc.lon}°E`);
  set('localtimeFull',   loc.localtime);
  set('lastUpdatedFull', curr.last_updated);
}

function uvLabel(uv) {
  if (uv <= 2)  return `${uv} — Low`;
  if (uv <= 5)  return `${uv} — Moderate`;
  if (uv <= 7)  return `${uv} — High`;
  if (uv <= 10) return `${uv} — Very High`;
  return `${uv} — Extreme`;
}

function set(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;  // safely skips if ID not found
}

function showLoading(state) {
  const btn = document.querySelector('.search-btn');
  if (btn) btn.textContent = state ? 'Loading...' : 'Search';
}

function setCity(name) {
  document.getElementById('searchInput').value = name;
  loadWeather();
}

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('searchInput');
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') loadWeather();
    });
  }
});
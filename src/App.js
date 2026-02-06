import { useState, useEffect } from 'react';
import styles from './App.module.css';

// WMO Weather interpretation codes to condition mapping
const weatherCodeToCondition = {
  0: { condition: 'Clear', description: 'Açık', icon: '☀️' },
  1: { condition: 'Clear', description: 'Çoğunlukla Açık', icon: '🌤️' },
  2: { condition: 'Clouds', description: 'Parçalı Bulutlu', icon: '⛅' },
  3: { condition: 'Clouds', description: 'Bulutlu', icon: '☁️' },
  45: { condition: 'Mist', description: 'Sisli', icon: '🌫️' },
  48: { condition: 'Mist', description: 'Kırağılı Sis', icon: '🌫️' },
  51: { condition: 'Drizzle', description: 'Hafif Çisenti', icon: '🌦️' },
  53: { condition: 'Drizzle', description: 'Orta Çisenti', icon: '🌦️' },
  55: { condition: 'Drizzle', description: 'Yoğun Çisenti', icon: '🌦️' },
  56: { condition: 'Drizzle', description: 'Dondurucu Çisenti', icon: '🌨️' },
  57: { condition: 'Drizzle', description: 'Yoğun Dondurucu Çisenti', icon: '🌨️' },
  61: { condition: 'Rain', description: 'Hafif Yağmur', icon: '🌧️' },
  63: { condition: 'Rain', description: 'Orta Yağmur', icon: '🌧️' },
  65: { condition: 'Rain', description: 'Şiddetli Yağmur', icon: '🌧️' },
  66: { condition: 'Rain', description: 'Dondurucu Yağmur', icon: '🌨️' },
  67: { condition: 'Rain', description: 'Şiddetli Dondurucu Yağmur', icon: '🌨️' },
  71: { condition: 'Snow', description: 'Hafif Kar', icon: '🌨️' },
  73: { condition: 'Snow', description: 'Orta Kar', icon: '❄️' },
  75: { condition: 'Snow', description: 'Yoğun Kar', icon: '❄️' },
  77: { condition: 'Snow', description: 'Kar Taneleri', icon: '❄️' },
  80: { condition: 'Rain', description: 'Hafif Sağanak', icon: '🌦️' },
  81: { condition: 'Rain', description: 'Orta Sağanak', icon: '🌧️' },
  82: { condition: 'Rain', description: 'Şiddetli Sağanak', icon: '🌧️' },
  85: { condition: 'Snow', description: 'Hafif Kar Sağanağı', icon: '🌨️' },
  86: { condition: 'Snow', description: 'Yoğun Kar Sağanağı', icon: '❄️' },
  95: { condition: 'Thunderstorm', description: 'Gök Gürültülü Fırtına', icon: '⛈️' },
  96: { condition: 'Thunderstorm', description: 'Hafif Dolu ile Fırtına', icon: '⛈️' },
  99: { condition: 'Thunderstorm', description: 'Şiddetli Dolu ile Fırtına', icon: '⛈️' }
};

// Theme definitions
const themes = [
  { id: 'modern', name: 'Modern', icon: '✨', color: '#667eea' },
  { id: 'pixel', name: 'Piksel', icon: '👾', color: '#5fcde4' },
  { id: 'neon', name: 'Neon', icon: '💜', color: '#ff00ff' },
  { id: 'digital', name: 'Dijital', icon: '🤖', color: '#00ff00' },
  { id: 'nature', name: 'Doğa', icon: '🌿', color: '#71b280' }
];

// Convert country code to flag emoji
const countryCodeToFlag = (countryCode) => {
  if (!countryCode || countryCode.length !== 2) return '🌍';
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

// Popular cities with their coordinates
const popularCities = [
  { name: 'İstanbul', country: 'TR', lat: 41.0082, lon: 28.9784, flag: '🇹🇷' },
  { name: 'Ankara', country: 'TR', lat: 39.9334, lon: 32.8597, flag: '🇹🇷' },
  { name: 'İzmir', country: 'TR', lat: 38.4237, lon: 27.1428, flag: '🇹🇷' },
  { name: 'Antalya', country: 'TR', lat: 36.8969, lon: 30.7133, flag: '🇹🇷' },
  { name: 'London', country: 'UK', lat: 51.5074, lon: -0.1278, flag: '🇬🇧' },
  { name: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522, flag: '🇫🇷' },
  { name: 'New York', country: 'US', lat: 40.7128, lon: -74.0060, flag: '🇺🇸' },
  { name: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503, flag: '🇯🇵' },
  { name: 'Berlin', country: 'DE', lat: 52.5200, lon: 13.4050, flag: '🇩🇪' },
  { name: 'Dubai', country: 'AE', lat: 25.2048, lon: 55.2708, flag: '🇦🇪' },
  { name: 'Sydney', country: 'AU', lat: -33.8688, lon: 151.2093, flag: '🇦🇺' },
  { name: 'Moscow', country: 'RU', lat: 55.7558, lon: 37.6173, flag: '🇷🇺' }
];

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentCity, setCurrentCity] = useState({ name: 'İstanbul', country: 'TR', lat: 41.0082, lon: 28.9784, flag: '🇹🇷' });
  const [searchInput, setSearchInput] = useState('');
  const [currentTheme, setCurrentTheme] = useState('modern');
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('weatherFocusDarkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('weatherFocusDarkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const fetchWeatherData = async (cityData) => {
    setLoading(true);
    setError(null);

    try {
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.lat}&longitude=${cityData.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;
      const response = await fetch(weatherUrl);

      if (!response.ok) throw new Error('Hava durumu verileri alınamadı');

      const data = await response.json();
      const weatherCode = data.current.weather_code;
      const weatherInfo = weatherCodeToCondition[weatherCode] || {
        condition: 'Clear', description: 'Bilinmiyor', icon: '🌤️'
      };

      setWeatherData({
        city: cityData.name,
        country: cityData.country,
        flag: cityData.flag || '🌍',
        temperature: Math.round(data.current.temperature_2m),
        condition: weatherInfo.condition,
        description: weatherInfo.description,
        icon: weatherInfo.icon,
        humidity: data.current.relative_humidity_2m,
        windSpeed: data.current.wind_speed_10m.toFixed(1),
        feelsLike: Math.round(data.current.apparent_temperature),
        weatherCode: weatherCode
      });

      setLastUpdated(new Date().toLocaleTimeString('tr-TR'));
    } catch (err) {
      console.error('Weather API Error:', err);
      setError(err.message || 'Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const searchCity = async (cityName) => {
    try {
      const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=tr`;
      const response = await fetch(geocodeUrl);

      if (!response.ok) throw new Error('Şehir araması başarısız');

      const data = await response.json();

      if (!data.results || data.results.length === 0) {
        throw new Error(`"${cityName}" şehri bulunamadı`);
      }

      const result = data.results[0];
      const countryCode = result.country_code || 'XX';
      return {
        name: result.name,
        country: countryCode,
        lat: result.latitude,
        lon: result.longitude,
        flag: countryCodeToFlag(countryCode)
      };
    } catch (err) {
      throw err;
    }
  };

  useEffect(() => {
    fetchWeatherData(currentCity);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const cityData = await searchCity(searchInput.trim());
      setCurrentCity(cityData);
      await fetchWeatherData(cityData);
      setSearchInput('');
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleCitySelect = (city) => {
    setCurrentCity(city);
    fetchWeatherData(city);
  };

  const handleThemeSelect = (themeId) => {
    setCurrentTheme(themeId);
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const handleRefresh = () => {
    fetchWeatherData(currentCity);
  };

  const containerClass = `${styles.container} ${styles[`theme_${currentTheme}`]} ${darkMode ? styles.darkMode : styles.lightMode}`;
  const cardClass = `${styles.weatherCard} ${styles[`card_${currentTheme}`]}`;

  return (
    <div className={containerClass}>
      {/* Main Layout: Theme Bar | Weather Card | Dark Mode */}
      <div className={styles.mainLayout}>

        {/* Left Side - Theme Bar */}
        <div className={styles.sidePanel}>
          <div className={styles.themeBarVertical}>
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => handleThemeSelect(theme.id)}
                className={`${styles.themeButtonVertical} ${currentTheme === theme.id ? styles.activeTheme : ''}`}
                style={{ '--theme-color': theme.color }}
                title={theme.name}
              >
                <span className={styles.themeButtonIcon}>{theme.icon}</span>
                {currentTheme === theme.id && <span className={styles.activeIndicatorVertical}></span>}
              </button>
            ))}
          </div>
        </div>

        {/* Center - Weather Card */}
        <div className={cardClass}>
          <h1 className={styles.title}>Weather Focus</h1>
          <p className={styles.subtitle}>Gerçek zamanlı hava durumu</p>

          <div className={`${styles.searchSection} ${isSearchFocused ? styles.searchFocused : ''}`}>
            <form onSubmit={handleSearch} className={styles.searchForm}>
              <div className={styles.searchIcon}>🔍</div>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="Şehir ara..."
                className={styles.searchInput}
              />
              {searchInput && (
                <button
                  type="button"
                  className={styles.clearButton}
                  onClick={() => setSearchInput('')}
                >
                  ✕
                </button>
              )}
              <button type="submit" className={styles.searchButton} disabled={loading}>
                Ara
              </button>
            </form>
          </div>

          <div className={styles.cityGrid}>
            {popularCities.slice(0, 8).map((city) => (
              <button
                key={city.name}
                onClick={() => handleCitySelect(city)}
                className={`${styles.cityCard} ${currentCity.name === city.name ? styles.activeCityCard : ''}`}
                disabled={loading}
              >
                <span className={styles.cityFlag}>{city.flag}</span>
                <span className={styles.cityCardName}>{city.name}</span>
              </button>
            ))}
          </div>

          {loading && (
            <div className={styles.loadingInner}>
              <div className={styles.spinnerSmall}></div>
              <p>Hava durumu yükleniyor...</p>
            </div>
          )}

          {error && !loading && (
            <div className={styles.errorInner}>
              <span className={styles.errorIconSmall}>⚠️</span>
              <p>{error}</p>
              <button className={styles.retryButtonSmall} onClick={handleRefresh}>
                Tekrar Dene
              </button>
            </div>
          )}

          {!loading && !error && weatherData && (
            <>
              <h2 className={styles.cityName}>
                <span className={styles.cityFlag}>{weatherData.flag}</span>
                {weatherData.city}
                <span className={styles.countryBadge}>{weatherData.flag}</span>
              </h2>

              <div className={styles.weatherIcon}>{weatherData.icon}</div>

              <p className={styles.temperature}>
                {weatherData.temperature}
                <span className={styles.temperatureUnit}>°C</span>
              </p>

              <p className={styles.condition}>{weatherData.description}</p>

              <div className={styles.details}>
                <div className={styles.detailItem}>
                  <span className={styles.detailIcon}>🌡️</span>
                  <span className={styles.detailValue}>{weatherData.feelsLike}°C</span>
                  <span className={styles.detailLabel}>Hissedilen</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailIcon}>💧</span>
                  <span className={styles.detailValue}>{weatherData.humidity}%</span>
                  <span className={styles.detailLabel}>Nem</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailIcon}>💨</span>
                  <span className={styles.detailValue}>{weatherData.windSpeed}</span>
                  <span className={styles.detailLabel}>km/h</span>
                </div>
              </div>

              <div className={styles.refreshSection}>
                <button className={styles.refreshButton} onClick={handleRefresh}>
                  🔄 Yenile
                </button>
                {lastUpdated && (
                  <span className={styles.lastUpdated}>{lastUpdated}</span>
                )}
              </div>
            </>
          )}

          <p className={styles.apiCredit}>
            Powered by <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>
          </p>
        </div>

        {/* Right Side - Dark Mode Toggle */}
        <div className={styles.sidePanel}>
          <button
            className={styles.darkModeToggle}
            onClick={toggleDarkMode}
            title={darkMode ? 'Açık Mod' : 'Karanlık Mod'}
          >
            <span className={styles.darkModeIcon}>{darkMode ? '☀️' : '🌙'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

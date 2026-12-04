import { Service, computed, signal } from '@angular/core';

export interface WeatherCondition {
  char: string;   // 晴
  pinyin: string; // qíng
  label: string;  // Clear
}

interface WeatherState {
  temperature: number;
  code: number;
  wind: number;
  place: string;
}

// Used when the user blocks location access
const FALLBACK = { lat: 51.05, lon: 3.72, place: 'Gent' };

@Service()
export class Weather {
  private readonly state = signal<WeatherState | null>(null);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly temperature = computed(() => this.state()?.temperature ?? null);
  readonly wind = computed(() => this.state()?.wind ?? null);
  readonly place = computed(() => this.state()?.place ?? '');
  readonly condition = computed<WeatherCondition | null>(() => {
    const s = this.state();
    return s ? toCondition(s.code) : null;
  });

  /** Ask the browser for a location, then fetch the weather (only once). */
  load(): void {
    if (this.state() || this.loading()) return;
    this.loading.set(true);

    if (!('geolocation' in navigator)) {
      this.fetchWeather(FALLBACK.lat, FALLBACK.lon, FALLBACK.place);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => this.fetchWeather(pos.coords.latitude, pos.coords.longitude, '你的位置'),
      () => this.fetchWeather(FALLBACK.lat, FALLBACK.lon, FALLBACK.place),
      { timeout: 5000 },
    );
  }

  private async fetchWeather(lat: number, lon: number, place: string): Promise<void> {
    try {
      // Open-Meteo is free and needs no API key, so it works on static hosting
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(2)}` +
        `&longitude=${lon.toFixed(2)}&current=temperature_2m,weather_code,wind_speed_10m`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      this.state.set({
        temperature: Math.round(data.current.temperature_2m),
        code: data.current.weather_code,
        wind: Math.round(data.current.wind_speed_10m),
        place,
      });
      this.error.set(null);
    } catch {
      this.error.set('天气暂时不可用 · Weather unavailable');
    } finally {
      this.loading.set(false);
    }
  }
}

/** Map WMO weather codes (from Open-Meteo) to a Chinese character */
function toCondition(code: number): WeatherCondition {
  if (code === 0) return { char: '晴', pinyin: 'qíng', label: 'Clear' };
  if (code <= 2) return { char: '晴', pinyin: 'qíng', label: 'Mostly clear' };
  if (code === 3) return { char: '阴', pinyin: 'yīn', label: 'Overcast' };
  if (code <= 48) return { char: '雾', pinyin: 'wù', label: 'Fog' };
  if (code <= 67) return { char: '雨', pinyin: 'yǔ', label: 'Rain' };
  if (code <= 77) return { char: '雪', pinyin: 'xuě', label: 'Snow' };
  if (code <= 82) return { char: '雨', pinyin: 'yǔ', label: 'Showers' };
  if (code <= 86) return { char: '雪', pinyin: 'xuě', label: 'Snow showers' };
  return { char: '雷', pinyin: 'léi', label: 'Thunderstorm' };
}

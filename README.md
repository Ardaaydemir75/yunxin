# 运信 YùnXìn

A Chinese zodiac app in the style of WeChat, built with Angular 22 (signals + services).

## Features
- **消息 Chats**: live date/time, weather bot (Open-Meteo), and your zodiac animal sending the quote of the day
- **生肖 Zodiac**: the 12 animals with element, traits and years (searchable)
- **发现 Discover**: "摇一摇" shake for a random horoscope quote, lucky number and colour
- **我 Me**: birthday → animal, element (五行) and yin/yang force, plus a shareable link
- **/share?b=yyyy-mm-dd&n=Name**: public share card for socials
- Responsive: bottom tab bar on mobile, WeChat desktop sidebar layout on large screens

## Structure (service → component → view)
| Service | Signals it exposes |
|---|---|
| `Clock` | `now`, `time`, `dateCn`, `weekdayCn` (ticks every second) |
| `Weather` | `condition`, `temperature`, `wind`, `loading`, `error` |
| `Zodiac` | calculations: lunar year, animal, element, yin/yang |
| `Horoscope` | quotes per animal, daily quote, lucky number/colour |
| `Profile` | `name`, `birthday` (saved in localStorage), `zodiacProfile` (computed) |
| `Share` | share link, social links, `copied` |

## Run
```bash
npm install
npm start
```

## Deploy
Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`
(Settings → Pages → Source: **GitHub Actions**).

## Images
Put your own images in `public/`: `logo.png`, `bot-weather.png`, `og-image.jpg`,
`mascots/<animal>.png` (rat, ox, tiger, rabbit, dragon, snake, horse, goat, monkey, rooster, dog, pig).
Without them the app shows the Chinese characters instead.

# Cartoon History Shorts

Claude Code uchun skill: mavzuni ayting, u ssenariy yozadi, multfilm qahramonlari va realistik 3D buyumlar bilan animatsiya qiladi, tovush qo'yadi va tayyor vertikal MP4 (1440×2560, 60 kadr/s) chiqaradi. Hammasi o'z kompyuteringizda ishlaydi.

*A Claude Code skill that turns a true story into a finished vertical cartoon Short, rendered on your own computer. English instructions are below.*

## O'rnatish

**Kerak bo'ladi:** [Node.js 18+](https://nodejs.org), [Python 3.9+](https://python.org) va ffmpeg (macOS: `brew install ffmpeg`, Windows: `winget install Gyan.FFmpeg`, Linux: `sudo apt install ffmpeg`).

Claude Code ichida:

```
/plugin marketplace add Hayotilla1/cartoon-history-shorts
```
```
/plugin install cartoon-history-shorts@cartoon-shorts
```

Keyin Claude Code'ni qayta ishga tushiring.

## Ishlatish

Oddiy gap bilan yozing:

> Al-Xorazmiy haqida 70 soniyalik multfilm short qil

Claude mavzuni tekshiradi, ssenariyni ko'rsatadi, sahnalar rasmini yuboradi va oxirida `out/film.mp4` ni beradi.

- **Ovoz:** o'zingiz yozgan fayl yoki ElevenLabs kabi xizmat. Ulanmagan bo'lsa, Claude ssenariyni nusxalash uchun tayyorlab beradi.
- **Fonlar:** rasm yaratuvchi xizmat (masalan Canva) yoki tayyor so'rov matnlari. Fon bo'lmasa ham qoralama ishlaydi.
- **Vaqt:** videokartasi bor laptopda render bir necha daqiqa, videokartasiz taxminan 15–40 daqiqa (bir nechta brauzer parallel ishlaydi, 4 tasi uchun ~6 GB xotira kerak).

## Install (English)

Install Node.js 18+, Python 3.9+ and ffmpeg, run the two `/plugin` commands above in Claude Code, restart it, then ask for a cartoon short about any topic.

## Tarkibi / What is inside

- `skills/cartoon-history-short/SKILL.md` – ish tartibi
- `references/` – hikoya formulasi, kamera va hazil katalogi, dvigatel qo'llanmasi
- `kit/` – dvigatel va `short.mjs` buyruqlari
- `template/` – kichik boshlang'ich film
- `example/` – 33 sahnali to'liq namuna: Mirzo Ulug'bek
- `example-harrison/` – 38 sahnali tezroq namuna: Jon Garrison va dengiz soati (kemalar, dengiz, XVIII asr kiyimlari)
- `kit/web/shelf.js` – tayyor 3D buyumlar: kema, jonli dengiz, soatlar, yer shari, oltin sandiq va boshqalar

Litsenziya: MIT. three.js (MIT) va Archivo Black shrifti (OFL 1.1) o'z litsenziyasida.

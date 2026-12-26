# Zikr Counter

Say your dhikr aloud and the page counts it for you. Free, private, runs entirely in the browser.

- Speech: Web Speech API (Chrome / Edge). Auto mode tries Arabic, Bengali, English, Urdu and Hindi.
- Pronunciation tolerant: text in any script is turned into a sound skeleton and matched with small differences allowed (`js/matcher.js`).
- Back-to-back recitation is counted correctly.
- Counts are saved in `localStorage` until you reset them or clear the browser data.

Open `index.html` over HTTPS (or `localhost`) so the microphone can be used. Bengali notes: `README-bn.txt`.

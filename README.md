# Voicebot Interface

A React interface for placing outbound phone calls through Twilio, backed by a small Express API that keeps the Twilio credentials on the server.

## How it works

```
React app  ->  POST /make-call (Express)  ->  Twilio  ->  phone call
```

The person who answers currently hears Twilio's sample hold music.

## Tech stack

React, Tailwind CSS, Node.js, Express, Twilio

## Getting started

You need Node.js and a Twilio account with a phone number.

```bash
git clone https://github.com/yashp1811/voice.git
cd voice

# API, runs on http://localhost:5000
cd express-backend
npm install
cp .env.example .env     # add your Twilio credentials
npm start

# Interface, in a second terminal, runs on http://localhost:3000
cd voice
npm install
npm start
```

Run the tests with `npm test`.

## Status

This is a prototype.

- Calls work. The conversation panel is a placeholder, and the Infer.so client in `src/services/inferService.js` is not connected yet.
- `/make-call` has no authentication, so run it locally only.
- `REACT_APP_` values are bundled into the browser code. Move the Infer.so key to the backend before using that client.

## License

[MIT](LICENSE)

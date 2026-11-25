import { createApp } from './app.js';

const port = Number(process.env.PORT ?? '3206');
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('invalid_PORT');
createApp().listen(port, '0.0.0.0');

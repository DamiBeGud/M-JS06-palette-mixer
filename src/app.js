import express from 'express';

function isIntegerIn(value, min, max) {
  return Number.isInteger(value) && value >= min && value <= max;
}

export function blend(colors, weights) {
  if (!Array.isArray(colors) || colors.length < 2 || colors.length > 12 ||
      !colors.every((color) => Array.isArray(color) && color.length === 3 &&
        color.every((channel) => isIntegerIn(channel, 0, 255))) ||
      !Array.isArray(weights) || weights.length !== colors.length ||
      !weights.every((weight) => isIntegerIn(weight, 1, 100))) {
    return null;
  }
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  const rgb = [0, 1, 2].map((channel) => {
    const weightedSum = colors.reduce((sum, color, index) => sum + color[channel] * weights[index], 0);
    return Math.floor((2 * weightedSum + totalWeight) / (2 * totalWeight));
  });
  return { rgb, hex: `#${rgb.map((channel) => channel.toString(16).padStart(2, '0')).join('')}` };
}

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '8kb' }));
  app.get('/readyz', (_request, response) => response.json({ status: 'ready' }));
  app.post('/blend', (request, response) => {
    const result = blend(request.body?.colors, request.body?.weights);
    if (result === null) return response.status(400).json({ error: 'invalid_palette' });
    return response.json(result);
  });
  return app;
}

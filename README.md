# Palette Mixer

A small Express API that blends RGB palettes with positive integer weights. Use Node 22–25. Run `npm ci`, `npm test` and `npm start`. The server listens on all interfaces on port 3206 by default. `PORT` overrides it.

`GET /readyz` returns readiness. `POST /blend` takes `colors` as RGB triples and a matching array of integer `weights`. It returns `rgb` and lowercase `hex`. Weighted channels round to the nearest integer, with ties rounding up. Invalid palettes yield HTTP 400. The service needs no database or credential.

AI-assisted benchmark source. Native HTTP tests use a loopback listener.

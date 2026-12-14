# Liwa After Festival

A small Arabic/English web prototype for small date producers in Liwa, Al Dhafra, built for Tatweer Hackathon Edition 2 (Track 2: Community).

**Live demo:** https://mediatalks2000.github.io/liwa-after-festival/ · **Video:** https://mediatalks2000.github.io/liwa-after-festival/evidence/demo.mp4 · **Evidence summary:** [EVIDENCE.md](EVIDENCE.md)

## Problem and user

Working hypothesis: festival visitors lose touch with a small producer after they leave. A simple page they can return to may make a later enquiry easier. Neither the need nor any sales benefit has been validated.

## What it does

1. Shows a demonstration producer page with two fictional date products; the display name can be previewed locally.
2. Lets a visitor choose a product and quantity (1–20), optionally adds their area and wanted date for delivery, and writes an enquiry draft in Arabic or English.
3. The visitor can copy or download the draft. Nothing is sent, ordered or paid for by the app.

The draft is built from a fixed template (no AI, no network, no subscription).

## Run

```sh
python3 -m http.server 8766 --bind 127.0.0.1
```

Run it from this folder and open http://127.0.0.1:8766/

## Tests

```sh
node --test
```

Checked with Node 20. See [TEST-EVIDENCE.md](TEST-EVIDENCE.md).

## Limits

- All producer and product content is fictional. No producer is onboarded; no prices, stock or delivery are offered.
- No partnership with any festival, producer or service.
- The stall image is AI-generated, not a photo of a real producer or event.

The first version was written on 4 December 2026. AI tools were used to help write the code, documents and image, as the event rules allow.

# Hermes Agent Explainer

A 40-second vertical Remotion explainer in Indonesian.

## Specs
- 1080×1920, 30 FPS, 40 seconds
- Remotion + Node.js
- Indonesian male voice: Microsoft Edge TTS `id-ID-ArdiNeural`
- Rubik typeface
- Free/open-source workflow; no paid APIs

## Run locally
```bash
npm install
python3 -m pip install edge-tts
python3 scripts/generate_audio.py
npm run typecheck
npm run render
```

## GitHub Actions
Push to branch `hermes-agent-explainer` to generate scene previews. After reviewing and approving those previews, add `APPROVED.txt` in this project folder to trigger the full MP4 render.

## Accuracy notes
Hermes Agent is the open-source agent project by Nous Research. Provider/model and optional hosting costs are separate from the software license. See official docs: https://hermesagent.com/docs

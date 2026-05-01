# QuietTrip Thailand MVP

Prototype web app for international tourists who want help choosing quieter destinations in Thailand, especially secondary cities.

## What this MVP does

- Checks whether a destination is likely to feel quiet, moderate, or busy in a selected month
- Suggests a quieter alternative when the selected destination looks crowded
- Shows transport ideas, activities, a 2-day schedule, and a rough cost estimate
- Uses an English-first UI designed for foreign travelers

## Stack

- Static frontend: `index.html`, `styles.css`, `app.js`
- Serverless API: `api/agent.js`
- Optional free-model integration: Hugging Face Inference Providers via `HF_API_TOKEN`
- Deployment config: `vercel.json`

## Local note

This project is optimized for Vercel because it combines static files with an `api/` serverless function.

If you want the optional AI summary:

1. Create a Hugging Face access token with Inference Providers permission.
2. Add it as `HF_API_TOKEN`.
3. Copy `.env.example` to your local environment if needed.

Without that token, the app still works using the built-in recommendation engine and fallback summary.

## Deploy on Vercel

1. Push this folder to GitHub.
2. Import the repo into Vercel.
3. Set environment variable `HF_API_TOKEN` if you want the free-model summary mode.
4. Deploy.

The app is already structured for Vercel's default behavior:

- `index.html`, `styles.css`, and `app.js` are served as static assets
- `api/agent.js` is deployed as a serverless function
- `vercel.json` adds basic security and caching headers

## Free model note

The API is prepared for Hugging Face's OpenAI-compatible chat completion endpoint and uses `openai/gpt-oss-20b` as the default free-model option when available through the configured Hugging Face account.

Official references:

- https://huggingface.co/docs/inference-providers/en/tasks/chat-completion
- https://huggingface.co/docs/api-inference/quicktour

# my-api

A small API built with Node.js and Express, with an automated CI/CD pipeline.

Live URL: https://my-api-cith.onrender.com

## Endpoints

| Endpoint | What it does |
|---|---|
| `GET /health` | Shows that the API is running, and which commit is live |
| `GET /add?a=2&b=3` | Adds two numbers |

## Run it on your computer

```
npm ci
npm test
npm start
```

Then open http://localhost:3000/health

## Tests

- `test/math.test.js`: unit test for the `add` function
- `test/api.test.js`: integration tests for `/health` and `/add`

## Tools used

- CI/CD platform: GitHub Actions
- Deployment target: Render (Web Service, Free instance)
- Configuration file: `.github/workflows/ci-cd.yml`

## What the pipeline does

Push to main → Install → Build check → Test → Create artifact → Deploy to Render → Health check

1. **Trigger:** runs on every push to `main`.
2. **Install:** `npm ci` downloads the packages.
3. **Build check:** `node --check` looks for syntax errors.
4. **Test:** `npm test` runs all tests. If one fails, the pipeline stops.
5. **Artifact:** the app files are saved as `my-api` in the workflow run.
6. **Deploy:** only from `main`, and only if the steps above pass. A Render deploy hook tells Render to build the same commit. (Render builds from the repository, not from the saved artifact.)
7. **Health check:** waits until `/health` shows the new commit. If it never does, the run fails.

## How to trigger the pipeline manually

1. Open the repository on GitHub.
2. Click **Actions**, then **CI-CD**.
3. Click **Run workflow**, choose `main`, then click **Run workflow**.

## Settings needed in GitHub

- Secret `RENDER_DEPLOY_HOOK_URL`: the Render deploy hook (keep it private)
- Variable `APP_URL`: the live URL of the API

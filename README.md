# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@1.7.0 create --template minimal --types ts --install npm worldx-app
```

## Adding features

Add features to your project with `sv add`:

```sh
npx sv add
```

For example, to add Tailwind CSS:

```sh
npx sv add tailwindcss
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Docker

Copy `.env.example` to `.env`, set `DB_USER` to a non-root MySQL user and set `DB_PASSWORD`, then run:

```sh
docker compose up --build
```

MySQL listens on port `3306` inside Docker and is published on host port `3307` by default. For `npm run dev` on your machine, use `DB_HOST=localhost` and `DB_PORT=3307`. Compose configures its app container to use `DB_HOST=db` and `DB_PORT=3306` automatically. If host port `3307` is in use, change `DB_HOST_PORT` in `.env` to another free port (for example `3308`); keep `DB_PORT=3307` for local development.

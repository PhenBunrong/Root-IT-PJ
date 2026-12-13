# Root IT Support

Root IT Support is a Laravel 7 storefront and administration application.

## Run locally with Docker

Start Docker Desktop or Docker Engine with the Compose plugin, then run this command from the repository root.

```sh
docker compose up --build
```

Compose starts PHP 7.4 and MariaDB 10.11. On startup, the app creates `.env` from `.env.example` if needed, installs Composer dependencies, generates an application key if it is blank, and runs migrations. Once the app starts, open [http://localhost:8000](http://localhost:8000).

Compose supplies the database settings to the app container. To use a different host port, set `APP_PORT` in `.env` before starting Compose. Use `docker compose logs -f app` to follow startup logs and `docker compose down` to stop the stack. The database persists in a named volume.

## Run locally without Docker

Use PHP 7.4 with the GD and PDO MySQL extensions, Composer 2, and a MySQL or MariaDB database.

1. Copy `.env.example` to `.env` if it does not exist. In PowerShell, run `Copy-Item .env.example .env`.
2. Create a database and set `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` in `.env`. Configure mail if you need to send email locally.
3. Install dependencies, generate a key for the new environment, migrate the database, and start the server.

```sh
composer install
php artisan key:generate
php artisan migrate
php artisan serve
```

Open [http://localhost:8000](http://localhost:8000).

## Create a local administrator

Set `SEED_ADMIN_EMAIL` and a unique `SEED_ADMIN_PASSWORD` of at least 12 characters in `.env`. After the migrations complete, run the command for your setup.

| Setup | Command |
| --- | --- |
| Docker | `docker compose exec app php artisan db:seed` |
| Local PHP | `php artisan db:seed` |

The seeder requires both credentials and skips production. It creates the administrator only if the email does not already exist.

## Build frontend assets

The repository includes compiled assets for local startup. To rebuild after editing files under `resources/js` or `resources/sass`, run these commands on the host. The frontend build was verified with Node.js 24 and npm 11.

```sh
npm ci
npm run dev
```

Use `npm run watch` to rebuild as files change or `npm run prod` for optimized assets. Laravel Mix writes the bundles to `public/js` and `public/css` and updates `public/mix-manifest.json`. Webpack is pinned to `5.99.9` for compatibility with Laravel Mix 6.

## Deployment notes

- Set `APP_ENV=production`, `APP_DEBUG=false`, a unique `APP_KEY`, and production database/session/cache settings.
- Configure `STRIPE_KEY` and `STRIPE_SECRET` only when card payments are enabled. Payment credentials must remain outside source control.
- Run migrations as a controlled deployment step and serve the application through the `public` directory.
- The application uses Laravel 7-era packages; plan a framework and dependency upgrade before adopting current PHP runtimes or exposing the app to untrusted traffic.

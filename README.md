# Lovett Homes website

A standalone Next.js starter site for Lovett Homes, a land development company. It
includes a responsive home page with sections for innovation, projects, home
models, partners, and the company.

The project names, descriptions, images, and email address are starter content
and should be replaced with approved company information before launch.

## Run locally

```bash
cd LovettHomesDev-site
npm install
npm run dev
```

Open [http://localhost:3002](http://localhost:3002) to view the site. This
project uses port 3002 for both development and production to avoid conflicts
with other local projects.

## Contractor partnerships

The contractor form saves submissions in a hosted PostgreSQL database. The
dashboard is at `/partners-dashboard` and supports editing and CSV export.
**It has no authentication:** anyone who can reach the URL can view, edit, and
download contractor contact information. Do not expose it publicly until access
controls are added.

To configure the database:

### Local development

With PostgreSQL running locally, create a dedicated database and its tables:

```bash
createdb lovett_homes_partners
psql -d lovett_homes_partners -v ON_ERROR_STOP=1 -f scripts/partners-schema.sql
psql -d lovett_homes_partners -v ON_ERROR_STOP=1 -f scripts/mini-farms-schema.sql
```

For a PostgreSQL server using the `/tmp` Unix socket, add this to `.env.local`:

```text
PARTNERS_DATABASE_URL=postgresql:///lovett_homes_partners?host=/tmp
```

Restart the application. This database remains on this computer and is not
used by the deployed website.

### Hosted deployment

1. Provision a PostgreSQL database named `partners` with your hosting provider.
2. Set `PARTNERS_DATABASE_URL` to its connection string in `.env.local` for
   local development and in the hosting provider's environment settings for
   deployment. Follow your database provider's TLS requirements. Never commit
   the connection string.
3. Run `scripts/partners-schema.sql` against that database, for example:

   ```bash
   psql "$PARTNERS_DATABASE_URL" -v ON_ERROR_STOP=1 -f scripts/partners-schema.sql
   ```

   The environment variable must be exported in the shell for this command;
   the application reads `.env.local` itself. Run the command from this
   project's directory.
4. Restart the application after configuring the environment variable.

Until the database and table are configured, submissions and the dashboard
show an error; no information is saved.

## Mini-Farm interest

The Mini-Farm form uses the same `PARTNERS_DATABASE_URL` database as the
contractor form. After configuring the connection above, create its table:

```bash
psql "$PARTNERS_DATABASE_URL" -v ON_ERROR_STOP=1 -f scripts/mini-farms-schema.sql
```

The dashboard at `/client-dashboard` supports viewing, editing, and CSV export.
**It has no authentication:** anyone who can reach the URL can view, edit, and
download client contact information. Do not expose it publicly until access
controls are added. Until the database and table are configured, the form
displays an error and does not save submissions.

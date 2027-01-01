# Live leaderboard endpoint

`leaderboard.php` reads the AjLeaderboards tables and returns the JSON that the
website's Leaderboard section polls every 60 seconds.

| Board shown on the site | Table |
| --- | --- |
| Top Kills | `ajlb_statistic_player_kills` |
| Top Money | `ajlb_vault_eco_balance_commas` |
| Top Playtime | `ajlb_statistic_hours_played` |
| Most Deaths | `ajlb_statistic_deaths` |

## Deploy

1. Build the site (`npm run build`) and upload `dist/index.html` to the web root
   of a **PHP-enabled** host.
2. Upload `server/leaderboard.php` into the **same folder** as `index.html`.
   The site fetches `./leaderboard.php`, so the names must match.
3. Open `https://<your-domain>/leaderboard.php` once — you should see JSON.
   Reload the site: the Leaderboard badge switches from "Live demo" to "Live".

Hosting the static site on another domain (Netlify, Vercel, GitHub Pages)?
The endpoint already sends `Access-Control-Allow-Origin: *`, so build the site
with the full URL:

```bash
VITE_LEADERBOARD_ENDPOINT="https://<php-host>/leaderboard.php" npm run build
```

## If the file is unreachable

The site falls back to an auto-updating demo feed built from the last snapshot
and shows a "Live demo" badge, so the page never looks broken. Deploying this
file is what turns it into real data.

## Security

- This file holds the MySQL password. Keep it out of git (`server/leaderboard.php`
  is in `.gitignore`), out of `dist/`, and off any static-only host.
- It is fully public data: it only returns player names and stat values.
- Rotate the database password if the file is ever shared or exposed.

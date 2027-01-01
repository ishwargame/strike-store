<?php
/**
 * Strike Network — live leaderboard endpoint.
 *
 * PRIVATE FILE: it contains database credentials.
 *  - Never commit this file to git, never paste it in chat/Discord/forums.
 *  - Never put it inside a static build folder (dist/), an S3 bucket or any
 *    host that serves .php as plain text — the source would expose the password.
 *  - Upload it next to index.html on a PHP host (same folder, name: leaderboard.php).
 *
 * The website calls this file once a minute and expects JSON like:
 *   { "Top Kills": [["isuPlayz", 10], ...], "Top Money": [["paganmin", 685954], ...], ... }
 * Board keys/units are detected by the site; values must be plain numbers.
 */

$host = "148.113.13.227";
$port = 3306;
$name = "s5047_New";
$user = "u5047_w9hPYI7X8Q";
$pass = '7xUGOkW7PftiA3+mj.CRZ=1S';

/** Rows kept per board. The website shows the top 10. */
$limit = 10;

/**
 * AjLeaderboards tables. Keys are the board names the website shows
 * ("(hours)" is stripped and turned into the unit badge automatically).
 */
$boards = [
    "Top Kills" => "ajlb_statistic_player_kills",
    "Top Money" => "ajlb_vault_eco_balance_commas",
    "Top Playtime (hours)" => "ajlb_statistic_hours_played",
    "Most Deaths" => "ajlb_statistic_deaths",
];

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store, max-age=0");
header("X-Content-Type-Options: nosniff");
// Leaderboard stats are public. This lets a static copy of the site live on
// another domain (Netlify, Vercel, GitHub Pages...) and still read this file.
header("Access-Control-Allow-Origin: *");

if (($_SERVER["REQUEST_METHOD"] ?? "GET") === "OPTIONS") {
    http_response_code(204);
    exit;
}

try {
    $db = new PDO(
        "mysql:host=$host;port=$port;dbname=$name;charset=utf8mb4",
        $user,
        $pass,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_TIMEOUT => 5,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );

    $out = [];

    foreach ($boards as $title => $table) {
        try {
            // Table names come from the fixed list above — never from the request.
            $query = $db->query(
                "SELECT namecache, value FROM `$table` WHERE value > 0 ORDER BY value DESC LIMIT " . (int) $limit
            );

            $rows = [];
            foreach ($query as $row) {
                // namecache is the clean display name; displaynamecache/prefixcache
                // carry colour codes and rank prefixes that we do not want on the site.
                $player = trim((string) $row["namecache"]);
                if ($player === "") {
                    continue;
                }
                $rows[] = [$player, (int) round((float) $row["value"])];
            }

            $out[$title] = $rows;
        } catch (Throwable $e) {
            // One missing or broken table should not blank the other boards.
            continue;
        }
    }

    if ($out === []) {
        http_response_code(500);
        echo json_encode(["error" => "Leaderboard unavailable"]);
        exit;
    }

    echo json_encode($out, JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(["error" => "Leaderboard unavailable"]);
}

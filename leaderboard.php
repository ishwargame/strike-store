<?php
// Apne database ki details yahan bharo. Yeh file kisi ko mat bhejo.
$host = "148.113.13.227";
$port = 3306;
$name = "s5047_New";
$user = "u5047_w9hPYI7X8Q";
$pass = '7xUGOkW7PftiA3+mj.CRZ=1S';

header("Content-Type: application/json; charset=utf-8");
$boards = [
  "Top Kills" => "ajlb_statistic_player_kills",
  "Top Money" => "ajlb_vault_eco_balance_commas",
  "Top Playtime (hours)" => "ajlb_statistic_hours_played",
  "Most Deaths" => "ajlb_statistic_deaths",
];
try {
  $db = new PDO("mysql:host=$host;port=$port;dbname=$name;charset=utf8mb4", $user, $pass,
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_TIMEOUT => 5]);
  $out = [];
  foreach ($boards as $title => $table) {
    $q = $db->query("SELECT namecache, value FROM `$table` WHERE value > 0 ORDER BY value DESC LIMIT 10");
    $out[$title] = [];
    foreach ($q as $r) $out[$title][] = [$r["namecache"], (int)$r["value"]];
  }
  echo json_encode($out);
} catch (Exception $e) {
  http_response_code(500);
  echo json_encode(["error" => "Leaderboard unavailable"]);
}

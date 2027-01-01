import json, os, datetime
import pymysql

BOARDS = {
    "Top Kills": "ajlb_statistic_player_kills",
    "Top Money": "ajlb_vault_eco_balance_commas",
    "Top Playtime (hours)": "ajlb_statistic_hours_played",
    "Most Deaths": "ajlb_statistic_deaths",
}

db = pymysql.connect(host=os.environ["DB_HOST"], port=3306, user=os.environ["DB_USER"],
                     password=os.environ["DB_PASSWORD"], database=os.environ["DB_NAME"],
                     connect_timeout=15)
out = {}
with db.cursor() as cur:
    for title, table in BOARDS.items():
        cur.execute(f"SELECT namecache, value FROM `{table}` WHERE value > 0 ORDER BY value DESC LIMIT 10")
        out[title] = [[name, int(value)] for name, value in cur.fetchall() if name]
db.close()
out["updatedAt"] = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
with open("leaderboard.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False)

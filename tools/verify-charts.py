#!/usr/bin/env python3
"""Cross-check the pillars printed on /charts/ pages against two independent calendar libraries.

    pip install sxtwl lunar_python
    python3 tools/verify-charts.py

For every person in tools/charts-data.json it reads the pillars the built page actually shows
(the data-pillars attribute of the chart table) and compares them with:
  - sxtwl        (year by 立春, month by solar term, day and hour ganzhi)
  - lunar_python (EightChar: year, month, day, time)
Both get the true solar time the calculator uses (clock time + longitude correction - DST).
A time-unknown chart is checked at 00:30, 12:00 and 22:00 true solar time, so the three printed
pillars must hold across the day. Exits 1 on any mismatch.
"""
import json
import re
import sys
from datetime import datetime, timedelta
from pathlib import Path

import sxtwl
from lunar_python import Solar

ROOT = Path(__file__).resolve().parent.parent
GAN = "甲乙丙丁戊己庚辛壬癸"
ZHI = "子丑寅卯辰巳午未申酉戌亥"


def us_dst(y, m, d):
    """US rules for the years used here (1967-1986: last Sun Apr - last Sun Oct; 1987-2006: first Sun Apr -
    last Sun Oct; 2007+: second Sun Mar - first Sun Nov). Enough for a date-level check."""
    dt = datetime(y, m, d)

    def nth_sunday(year, month, n):
        first = datetime(year, month, 1)
        return first + timedelta(days=(6 - first.weekday()) % 7 + 7 * (n - 1))

    def last_sunday(year, month):
        nxt = datetime(year + (month == 12), month % 12 + 1, 1)
        last = nxt - timedelta(days=1)
        return last - timedelta(days=(last.weekday() + 1) % 7)

    if y >= 2007:
        start, end = nth_sunday(y, 3, 2), nth_sunday(y, 11, 1)
    elif y >= 1987:
        start, end = nth_sunday(y, 4, 1), last_sunday(y, 10)
    else:
        start, end = last_sunday(y, 4), last_sunday(y, 10)
    return start <= dt < end


def solar_dt(b, hh, mm):
    y, m, d = map(int, b["date"].split("-"))
    dst = b["dst"] == "us" and us_dst(y, m, d)
    corr = (b["lon"] - b["mer"]) * 4 - (60 if dst else 0)  # minutes, same method as the calculator (no equation of time)
    return datetime(y, m, d, hh, mm) + timedelta(minutes=corr)


def gz(stem, branch):
    return GAN[stem] + ZHI[branch]


def by_sxtwl(t):
    day = sxtwl.fromSolar(t.year, t.month, t.day)
    y, mo, d = day.getYearGZ(), day.getMonthGZ(), day.getDayGZ()
    h = day.getHourGZ(t.hour)
    return gz(y.tg, y.dz), gz(mo.tg, mo.dz), gz(d.tg, d.dz), gz(h.tg, h.dz)


def by_lunar(t):
    ec = Solar.fromYmdHms(t.year, t.month, t.day, t.hour, t.minute, 0).getLunar().getEightChar()
    return ec.getYear(), ec.getMonth(), ec.getDay(), ec.getTime()


def main():
    data = json.loads((ROOT / "tools" / "charts-data.json").read_text(encoding="utf-8"))
    fails = 0
    rows = []
    for p in data["people"]:
        page = (ROOT / "charts" / p["slug"] / "index.html").read_text(encoding="utf-8")
        shown = re.search(r'data-pillars="([^"]+)"', page).group(1).split()
        hour_shown, day_shown, month_shown, year_shown = shown
        b = p["birth"]
        if b["time"]:
            hh, mm = map(int, b["time"].split(":"))
            times = [solar_dt(b, hh, mm)]
        else:
            base = datetime(*map(int, b["date"].split("-")))
            times = [base.replace(hour=0, minute=30), base.replace(hour=12), base.replace(hour=22)]
        for t in times:
            for lib, fn in (("sxtwl", by_sxtwl), ("lunar_python", by_lunar)):
                yy, mo, dd, hr = fn(t)
                want = (year_shown, month_shown, day_shown)
                got = (yy, mo, dd)
                ok = got == want and (hour_shown == "?" or hr == hour_shown)
                if not ok:
                    fails += 1
                    print(f"FAIL {p['slug']} {lib} at {t:%Y-%m-%d %H:%M} solar: got {got} hour {hr}, page shows {shown}")
        rows.append(f"{p['slug']:<18} page {' '.join(shown):<14} solar {times[0]:%Y-%m-%d %H:%M}{'' if b['time'] else ' (+12:00/22:00)'}")
    print("\n".join(rows))
    print(("OK    " if not fails else "FAIL  ") + f"{len(data['people'])} charts x sxtwl + lunar_python, {fails} mismatches")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()

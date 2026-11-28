#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Patch 网狐6603 server configs for the containerised deployment.

Usage:
  patch_config.py --hp /opt/hp [--sql 172.29.0.10] [--redis 172.29.0.11] \
                  [--public-ip 38.14.197.87] [--sql-psw 'MtRoot2026Xz9!'] \
                  [--redis-psw filePass] [--log-ip 127.0.0.1] [--dry-run]

Handles:
  hp/login/config.ini                  (GBK-ish bytes, may contain invalid bytes -> byte-level)
  hp/Unicode/ServerParameter.ini       (UTF-8 BOM)
  hp/Unicode/ServerParameter_jd.ini    (UTF-16 LE BOM)
Idempotent: safe to re-run.
"""
import argparse
import os
import re
import sys

LINE_RE_S = re.compile(r"^(\s*)([A-Za-z_][\w]*)(\s*=\s*)(.*?)(\r?\n)?$")
LINE_RE_B = re.compile(rb"^(\s*)([A-Za-z_][\w]*)(\s*=\s*)(.*?)(\r?\n)?$")


def _patch(lines, rules, is_bytes):
    cur = b"" if is_bytes else ""
    out, changes = [], []
    for line in lines:
        m = re.match(rb"^\s*\[([^\]]+)\]" if is_bytes else r"^\s*\[([^\]]+)\]", line)
        if m:
            cur = m.group(1).strip().lower()
        m2 = (LINE_RE_B if is_bytes else LINE_RE_S).match(line)
        if m2:
            indent, key, eq, val, nl = m2.groups()
            for sec, k, v in rules:
                kb = k.lower()
                if (sec.lower().encode() if is_bytes else sec.lower()) == cur and \
                   (kb.encode() if is_bytes else kb) == key.lower():
                    nv = v.encode() if is_bytes else v
                    if val != nv:
                        changes.append("%s.%s: %r -> %r" % (
                            cur.decode() if is_bytes else cur, key.decode() if is_bytes else key,
                            val.decode("utf-8", "replace") if is_bytes else val, v))
                        line = (indent if is_bytes else indent) + key + eq + nv + (nl or (b"" if is_bytes else ""))
                    break
        out.append(line)
    return (b"".join(out) if is_bytes else "".join(out)), changes


def patch_file(path, rules, encoding):
    raw = open(path, "rb").read()
    if encoding in ("gbk", "bytes"):
        new, ch = _patch(raw.splitlines(keepends=True), rules, True)
    else:
        if encoding == "utf-8-sig":
            text = raw.decode("utf-8-sig", "surrogateescape")
            txt, ch = _patch(text.splitlines(keepends=True), rules, False)
            new = txt.encode("utf-8-sig", "surrogateescape")
        elif encoding == "utf-16":
            text = raw.decode("utf-16")  # handles BOM, strips it
            txt, ch = _patch(text.splitlines(keepends=True), rules, False)
            new = txt.encode("utf-16")   # re-adds BOM
        else:
            raise ValueError(encoding)
    return new, ch


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--hp", default="/opt/hp")
    ap.add_argument("--sql", default="172.29.0.10")
    ap.add_argument("--sql-psw", default="MtRoot2026Xz9!")
    ap.add_argument("--redis", default="172.29.0.11")
    ap.add_argument("--redis-psw", default="filePass")
    ap.add_argument("--public-ip", default="38.14.197.87")
    ap.add_argument("--log-ip", default="127.0.0.1")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    total = 0

    # ---- hp/login/config.ini : GBK-ish ----
    cfg = os.path.join(a.hp, "login", "config.ini")
    if os.path.exists(cfg):
        rules = [
            ("svr", "SqlIp", a.sql),
            ("svr", "SqlPsw", a.sql_psw),
            ("svr", "DbIp", "127.0.0.1"),
            ("svr", "RedisIp", a.redis),
            ("svr", "RedisPsw", a.redis_psw),
            ("svr", "CorrespondIp", "127.0.0.1"),
            ("svr", "LogSvrIp", a.log_ip),
            ("hall_-1", "HallSvrIp", a.public_ip),
            ("hall_-2", "HallSvrIp", a.public_ip),
        ]
        new, ch = patch_file(cfg, rules, "bytes")
        print("[config.ini] %d change(s)" % len(ch))
        for c in ch:
            print("   ", c)
        total += len(ch)
        if ch and not a.dry_run:
            open(cfg, "wb").write(new)

    # ---- hp/Unicode/ServerParameter*.ini ----
    for name, enc in (("ServerParameter.ini", "utf-8-sig"),
                      ("ServerParameter_jd.ini", "utf-16")):
        p = os.path.join(a.hp, "Unicode", name)
        if not os.path.exists(p):
            print("[%s] not found, skip" % name)
            continue
        rules = [
            ("Correspond", "ServicePort", "8410"),
            ("Correspond", "outServicePort", "8550"),
            ("LogonServer", "ServicePort", "8400"),
            ("ServerInfo", "ServiceAddr", a.public_ip),
            ("ServerInfo", "CorrespondAddr", "127.0.0.1"),
            ("RedisCfg", "RedisAddr", a.redis),
            ("RedisCfg", "Psw", a.redis_psw),
        ]
        for sec in ("PlatformDB", "TreasureDB", "AccountsDB"):
            rules += [(sec, "DBAddr", a.sql), (sec, "DBPort", "1433"),
                      (sec, "DBUser", "sa"), (sec, "DBPass", a.sql_psw)]
        new, ch = patch_file(p, rules, enc)
        print("[%s] %d change(s)" % (name, len(ch)))
        for c in ch:
            print("   ", c)
        total += len(ch)
        if ch and not a.dry_run:
            open(p, "wb").write(new)

    print("done, %d total change(s)%s" % (total, " (dry-run)" if a.dry_run else ""))


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Assemble the single-file app from the snapshot, the shell and the scripts.

    python3 build/build.py

Parts are concatenated in name order from build/parts/, the analyses from
build/ana/, and the stored snapshot is embedded as JSON in the page.
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def read_all(folder):
    d = os.path.join(ROOT, "build", folder)
    files = sorted(f for f in os.listdir(d) if f.endswith(".js"))
    return files, "\n".join(open(os.path.join(d, f), encoding="utf-8").read() for f in files)

def main():
    snap = open(os.path.join(ROOT, "data", "snapshot.json"), encoding="utf-8").read()
    shell = open(os.path.join(ROOT, "build", "shell.html"), encoding="utf-8").read()
    part_files, appjs = read_all("parts")
    ana_files, anajs = read_all("ana")
    assert "/*__ANALYSES__*/" in appjs, "analysis placeholder missing"
    appjs = appjs.replace("/*__ANALYSES__*/", anajs)
    assert "/*__DATA__*/" in shell and "/*__APPJS__*/" in shell
    html = shell.replace("/*__DATA__*/", snap).replace("/*__APPJS__*/", appjs)
    out = os.path.join(ROOT, "app", "UNICEF-Children.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(html)
    print("parts:", len(part_files), "analysis files:", len(ana_files))
    print("app/UNICEF-Children.html:", os.path.getsize(out), "bytes")

if __name__ == "__main__":
    main()

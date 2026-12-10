#!/usr/bin/env python3
"""Restore public, version-23 site artwork; verify each file before writing it."""
import concurrent.futures
import hashlib
import json
import pathlib
import tempfile
import urllib.parse
import urllib.request
import urllib.error
import time

root = pathlib.Path(__file__).resolve().parent.parent
manifest = json.loads((root / "scripts/site-v23-assets.json").read_text())
out = root / "dist/assets"


def restore(item):
    relative = pathlib.PurePosixPath(item["path"])
    if relative.is_absolute() or ".." in relative.parts:
        raise ValueError(f"Invalid asset path: {relative}")
    target = out.joinpath(*relative.parts)

    def valid(data):
        return len(data) == item["size"] and hashlib.sha256(data).hexdigest() == item["sha256"]

    if target.is_file() and valid(target.read_bytes()):
        return
    url = manifest["base_url"] + urllib.parse.quote(relative.as_posix())
    for attempt in range(3):
        try:
            with urllib.request.urlopen(url, timeout=25) as response:
                data = response.read(item["size"] + 1)
            break
        except (OSError, urllib.error.URLError):
            if attempt == 2:
                raise
            time.sleep(attempt + 1)
    if not valid(data):
        raise ValueError("Site image differs from v23. Use the v23 offline bundle.")
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=target.parent, delete=False) as f:
        temp = pathlib.Path(f.name)
        try:
            f.write(data)
        except BaseException:
            temp.unlink(missing_ok=True)
            raise
    try:
        temp.replace(target)
    finally:
        temp.unlink(missing_ok=True)


if __name__ == "__main__":
    errors = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        pending = {pool.submit(restore, item): item["path"] for item in manifest["files"]}
        for task in concurrent.futures.as_completed(pending):
            try:
                task.result()
            except Exception as exc:
                errors.append(f"{pending[task]}: {exc}")
    for msg in sorted(errors):
        print(msg)
    print(f"Verified {len(manifest['files']) - len(errors)}/{len(manifest['files'])} raster assets.")
    raise SystemExit(1 if errors else 0)

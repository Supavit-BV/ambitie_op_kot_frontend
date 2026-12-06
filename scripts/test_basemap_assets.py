import json
import os
import shutil
import subprocess
import tempfile
import tarfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class BasemapAssetsTest(unittest.TestCase):
    def test_build_fetches_basemap_assets(self):
        scripts = json.loads((ROOT / "package.json").read_text())["scripts"]
        self.assertIn("fetch-basemap-assets.sh", scripts["prebuild"])

    def test_partial_assets_do_not_hide_download_failure(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            public = root / "public"
            public.mkdir()
            shutil.copy(ROOT / "public/fetch-basemap-assets.sh", public)
            (public / "fonts/Noto Sans Regular").mkdir(parents=True)
            (public / "sprites").mkdir()
            (public / "sprites/light.png").write_bytes(b"partial")
            binary = root / "bin"
            binary.mkdir()
            curl = binary / "curl"
            curl.write_text("#!/bin/sh\nexit 1\n")
            curl.chmod(0o755)
            result = subprocess.run(
                ["bash", str(public / "fetch-basemap-assets.sh")],
                env={**os.environ, "PATH": f"{binary}:{os.environ['PATH']}"},
                capture_output=True,
                text=True,
            )
            self.assertNotEqual(result.returncode, 0)

    def test_build_rejects_unverified_asset_archive(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            public = root / "public"
            public.mkdir()
            shutil.copy(ROOT / "public/fetch-basemap-assets.sh", public)
            source = root / "basemaps-assets-main"
            for name in ("Noto Sans Regular", "Noto Sans Medium", "Noto Sans Italic"):
                directory = source / "fonts" / name
                directory.mkdir(parents=True)
                (directory / "0-255.pbf").write_bytes(b"unverified")
            sprites = source / "sprites/v4"
            sprites.mkdir(parents=True)
            for name in ("light.png", "light.json", "light@2x.png", "light@2x.json"):
                (sprites / name).write_bytes(b"unverified")
            archive = root / "unverified.tar.gz"
            with tarfile.open(archive, "w:gz") as output:
                output.add(source, arcname=source.name)
            binary = root / "bin"
            binary.mkdir()
            curl = binary / "curl"
            curl.write_text('#!/bin/sh\nwhile [ "$1" != "-o" ]; do shift; done\ncp "$FAKE_ARCHIVE" "$2"\n')
            curl.chmod(0o755)
            result = subprocess.run(
                ["bash", str(public / "fetch-basemap-assets.sh")],
                env={**os.environ, "PATH": f"{binary}:{os.environ['PATH']}", "FAKE_ARCHIVE": str(archive)},
                capture_output=True,
                text=True,
            )
            self.assertNotEqual(result.returncode, 0)


if __name__ == "__main__":
    unittest.main()

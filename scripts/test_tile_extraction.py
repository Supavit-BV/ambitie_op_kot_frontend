import os
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class TileExtractionTest(unittest.TestCase):
    def test_failed_extraction_preserves_existing_archive(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            script = root / "fetch-tiles.sh"
            shutil.copy(ROOT / "public/tiles/fetch-tiles.sh", script)
            archive = root / "ghent.pmtiles"
            archive.write_bytes(b"existing")
            binary = root / "bin"
            binary.mkdir()
            curl = binary / "curl"
            curl.write_text("#!/bin/sh\nprintf 200\n")
            curl.chmod(0o755)
            pmtiles = binary / "pmtiles"
            pmtiles.write_text('#!/bin/sh\nprintf incomplete > "$3"\nexit 1\n')
            pmtiles.chmod(0o755)
            result = subprocess.run(
                ["bash", str(script)],
                env={**os.environ, "PATH": f"{binary}:{os.environ['PATH']}"},
                capture_output=True,
                text=True,
            )
            self.assertNotEqual(result.returncode, 0)
            self.assertEqual(archive.read_bytes(), b"existing")

    def test_invalid_archive_is_not_published(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            script = root / "fetch-tiles.sh"
            shutil.copy(ROOT / "public/tiles/fetch-tiles.sh", script)
            archive = root / "ghent.pmtiles"
            archive.write_bytes(b"existing")
            binary = root / "bin"
            binary.mkdir()
            curl = binary / "curl"
            curl.write_text("#!/bin/sh\nprintf 200\n")
            curl.chmod(0o755)
            pmtiles = binary / "pmtiles"
            pmtiles.write_text('#!/bin/sh\nif [ "$1" = extract ]; then printf invalid > "$3"; exit 0; fi\nexit 1\n')
            pmtiles.chmod(0o755)
            result = subprocess.run(
                ["bash", str(script)],
                env={**os.environ, "PATH": f"{binary}:{os.environ['PATH']}"},
                capture_output=True,
                text=True,
            )
            self.assertNotEqual(result.returncode, 0)
            self.assertEqual(archive.read_bytes(), b"existing")


if __name__ == "__main__":
    unittest.main()

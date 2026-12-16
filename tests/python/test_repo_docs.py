import pathlib
import shutil
import subprocess

import pytest

ROOT = pathlib.Path(__file__).resolve().parents[2]

REQUIRED_DOCS = (
    "README.md",
    "README.ru.md",
    "LICENSE",
    "SECURITY.md",
    "CONTRIBUTING.md",
    "CODE_OF_CONDUCT.md",
    "CHANGELOG.md",
    "AGENTS.md",
    "docs/ARCHITECTURE.md",
    "docs/API.md",
    "docs/SCRAPING.md",
    "docs/I18N.md",
    "docs/DEVELOPMENT.md",
    ".github/workflows/ci.yml",
    ".github/workflows/release.yml",
    ".github/workflows/pages.yml",
)


def test_required_docs_exist():
    for name in REQUIRED_DOCS:
        assert (ROOT / name).is_file(), name


def test_required_docs_are_tracked():
    if shutil.which("git") is None:
        pytest.skip("git is not available")
    listed = subprocess.run(["git", "ls-files", "-z"], cwd=ROOT, capture_output=True, text=True, check=True)
    tracked = set(listed.stdout.split("\0"))
    for name in REQUIRED_DOCS:
        assert name in tracked, f"{name} is required by this test but is not tracked by git"


def test_readme_has_install_and_language_links():
    text = (ROOT / "README.md").read_text(encoding="utf-8")
    assert "hermes plugins install" in text
    assert "README.ru.md" in text
    assert "MIT" in text
    assert "SECURITY.md" in text


def test_preview_uses_the_framework_without_copied_files():
    import json

    package = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
    assert package["scripts"]["preview"] == "hermes-preview dev"
    assert package["scripts"]["preview:open"] == "hermes-preview dev --open"
    assert package["scripts"]["preview:build"] == "hermes-preview build"
    assert "@nemoking/hermes-plugin-preview" in package["devDependencies"]
    assert "@vscode/codicons" not in package["devDependencies"]
    preview = (ROOT / "preview/preview.js").read_text(encoding="utf-8")
    assert "definePreview" in preview
    static_backend = (ROOT / "preview/static-backend.js").read_text(encoding="utf-8")
    assert "defineStaticBackend" in static_backend
    assert (ROOT / "preview/backend.py").is_file()
    for copied in (
        "preview/sdk.js",
        "preview/shell.js",
        "preview/shell.css",
        "preview/styles.css",
        "preview/state.js",
        "preview/lib/preferences.js",
        "preview/main.js",
        "preview/api.py",
        "preview/static-api.js",
        "preview/index.html",
        "scripts/preview.mjs",
        "scripts/build-preview.mjs",
    ):
        assert not (ROOT / copied).exists(), f"{copied} should be provided by the preview framework"

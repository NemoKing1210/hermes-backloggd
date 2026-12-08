import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]


def test_required_docs_exist():
    for name in (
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
        "docs/adr/0001-self-contained-scraping.md",
        ".github/workflows/ci.yml",
        ".github/workflows/release.yml",
    ):
        assert (ROOT / name).is_file(), name


def test_readme_has_install_and_language_links():
    text = (ROOT / "README.md").read_text(encoding="utf-8")
    assert "hermes plugins install" in text
    assert "README.ru.md" in text
    assert "MIT" in text
    assert "SECURITY.md" in text

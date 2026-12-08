import json
import threading

from backloggd_games.storage import JsonStore, write_json_atomic


def test_roundtrip(tmp_path):
    s = JsonStore(tmp_path / "a.json")
    assert s.read({}) == {}
    s.write({"x": [1, 2]})
    assert json.loads((tmp_path / "a.json").read_text()) == {"x": [1, 2]}


def test_corrupt_json_returns_default_and_records_error(tmp_path):
    p = tmp_path / "a.json"
    p.write_text("{oops", encoding="utf-8")
    s = JsonStore(p)
    assert s.read({"safe": True}) == {"safe": True}
    assert s.last_error and "json" in s.last_error.lower()


def test_atomic_write_leaves_no_temp_files(tmp_path):
    write_json_atomic(tmp_path / "b.json", {"ok": 1})
    assert [p.name for p in tmp_path.iterdir()] == ["b.json"]


def test_concurrent_writes_stay_parseable(tmp_path):
    s = JsonStore(tmp_path / "c.json")

    def worker(n):
        for i in range(50):
            s.write({"n": n, "i": i})

    threads = [threading.Thread(target=worker, args=(n,)) for n in range(8)]
    [t.start() for t in threads]
    [t.join() for t in threads]
    assert json.loads((tmp_path / "c.json").read_text())["n"] in range(8)


def test_age_seconds(tmp_path):
    s = JsonStore(tmp_path / "d.json")
    assert s.age_seconds() is None
    s.write({})
    assert s.age_seconds() is not None

from backloggd_games.errors import error


def test_error_payload_shape():
    assert error("profile_not_found", status=404, username="x").to_payload() == {
        "code": "profile_not_found",
        "params": {"username": "x"},
        "detail": "Profile not found",
    }


def test_error_default_status_and_unknown_code():
    exc = error("unknown")
    assert exc.status == 400
    assert exc.to_payload()["detail"] == "Unknown error"

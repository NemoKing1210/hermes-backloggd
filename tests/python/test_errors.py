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


def test_write_error_codes_have_details():
    for code in (
        "auth_required",
        "auth_expired",
        "auth_invalid",
        "auth_mismatch",
        "browser_unavailable",
        "browser_no_session",
        "log_missing",
        "write_failed",
        "write_unconfirmed",
        "write_unsupported",
        "pending_not_found",
        "pending_conflict",
        "pending_expired",
    ):
        assert error(code).detail and error(code).detail != "Unknown error"

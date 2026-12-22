"""The daily unit: `genomics check` is its last step, so nothing unrelated may sit before it and fail."""
from pathlib import Path

UNIT = Path(__file__).resolve().parents[1] / "systemd" / "genomics.service"


def test_genomics_service_rebuilds_restarts_app_then_checks():
    steps = [line for line in UNIT.read_text().splitlines() if line.startswith("ExecStart=")]
    assert len(steps) == 3, steps
    assert steps[0].endswith("uv run genomics all")
    assert "docker restart uccc_genomics_app" in steps[1]
    assert steps[2].endswith("uv run genomics check")

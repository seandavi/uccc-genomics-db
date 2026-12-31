# Task runner. `just --list` for recipes. No dotenv loading on purpose: see AGENTS.md on PHI and $DATA.

default:
    @just --list

# once per checkout
install:
    uv sync --locked
    cd dashboard && npm ci
    cd web && bun install --frozen-lockfile

# the test and typecheck commands of .github/workflows/ci.yml (Postgres tests skip without TEST_DATABASE_URL)
check:
    uv run pytest -q
    cd dashboard && npm test
    cd web && bun run typecheck && bun test

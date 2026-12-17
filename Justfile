# hermes-backloggd — contributor tasks

setup:
    python -m pip install -e ".[dev]"
    npm ci

build:
    npm run build

build-check:
    npm run build:check

test-py:
    python -m pytest -q --cov=backloggd_games --cov-report=term-missing --cov-fail-under=80

test-js:
    npm test

test-js-coverage:
    npm run test:coverage

test: test-py test-js

lint:
    ruff check .
    npm run lint

fmt-check:
    ruff format --check .
    npm run format:check

fmt:
    ruff format .
    npm run format

i18n:
    npm run i18n:check

preview:
    npm run preview

preview-build:
    npm run preview:build

ci: build-check preview-build lint fmt-check i18n test test-js-coverage

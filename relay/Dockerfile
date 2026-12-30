# (pinned by digest; update the tag and the digest together)
FROM ghcr.io/astral-sh/uv:0.14.0-python3.13-trixie-slim@sha256:c6596cb2d83b5631eadfed47fc0e764ff04410627982464a773739d93a8a23a6
WORKDIR /app
ENV UV_COMPILE_BYTECODE=1 UV_LINK_MODE=copy UV_PYTHON_DOWNLOADS=never PYTHONUNBUFFERED=1
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev
COPY server.py .
RUN useradd --system --uid 10001 --no-create-home relay
USER 10001
EXPOSE 8080
CMD [".venv/bin/python", "server.py"]

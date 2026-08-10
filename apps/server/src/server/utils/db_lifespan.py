import os
from contextlib import asynccontextmanager
from logging import info

import certifi
from beanie import init_beanie
from fastapi import FastAPI
from pymongo import AsyncMongoClient

from server.models.secrets_model import Secret


@asynccontextmanager
async def db_lifespan(app: FastAPI):
    # Startup
    app.mongodb_client = AsyncMongoClient(
        os.environ["MONGODB_URI"], tlsCAFile=certifi.where()
    )
    app.database = app.mongodb_client[os.environ["DB_NAME"]]

    await init_beanie(
        database=app.database,
        document_models=[Secret],
    )

    ping_response = await app.database.command("ping")
    if int(ping_response["ok"]) != 1:
        raise Exception("Problem connecting to database cluster.")
    else:
        info("Connected to database cluster.")
    yield
    # Shutdown
    await app.mongodb_client.close()

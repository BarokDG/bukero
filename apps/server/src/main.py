import uvicorn
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pymongo.errors import DuplicateKeyError

from models.secrets_model import Secret
from schemas.secrets_schema import (
    SecretByIdResponse,
    SecretCreate,
    SecretCreateResponse,
    SecretListItem,
)
from utils.db_lifespan import db_lifespan
from utils.encode_decode_secret import decode_secret, encode_secret
from utils.should_be_active import should_be_active

load_dotenv()


app: FastAPI = FastAPI(lifespan=db_lifespan)

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"message": "Hello World"}


@app.get(
    "/secrets",
    response_description="Get secrets from the database",
)
async def list_secrets() -> list[SecretListItem]:
    secrets = await Secret.find().to_list(10)

    result: list[SecretListItem] = []
    for secret in secrets:
        is_active = should_be_active(secret.cron)
        secret_dict = secret.model_dump()
        secret_dict["is_active"] = is_active
        result.append(SecretListItem.model_validate(secret_dict))

    return result


@app.get(
    "/secrets/{secret_id}",
    response_description="Get a secret by ID",
)
async def get_secret(secret_id: str) -> SecretByIdResponse:
    secret = await Secret.get(secret_id)
    if not secret:
        raise HTTPException(status_code=404, detail="Secret not found")

    if not should_be_active(secret.cron):
        raise HTTPException(status_code=403, detail="Secret is not active")

    decrypted_value = decode_secret(secret.value)
    return SecretByIdResponse(secret=decrypted_value)


@app.post(
    "/secrets",
    response_description="Add a new secret to the database",
)
async def create_secret(secret: SecretCreate) -> SecretCreateResponse:
    try:
        new_secret = Secret(
            name=secret.name,
            value=encode_secret(secret.value),
            cron=secret.cron,
        )
        await new_secret.insert()
        return SecretCreateResponse.model_validate(new_secret)
    except DuplicateKeyError:
        raise HTTPException(
            status_code=400, detail="Secret with this name already exists."
        )


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)

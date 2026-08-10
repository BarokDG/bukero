import base64

SIZE = 32
FILL_CHAR = b"\0"


def encode_secret(secret: str) -> str:
    secret_bytes = secret.encode()

    if len(secret_bytes) < SIZE:
        secret_bytes = secret_bytes.ljust(SIZE, FILL_CHAR)

    encoded_bytes = base64.b64encode(secret_bytes)
    return encoded_bytes.decode("utf-8")


def decode_secret(encoded_secret: str) -> str:
    secret_bytes = base64.b64decode(encoded_secret)
    return secret_bytes.rstrip(FILL_CHAR).decode("utf-8")

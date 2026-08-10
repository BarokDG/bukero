from datetime import datetime

from beanie import PydanticObjectId
from pydantic import BaseModel, ConfigDict


class SecretCreate(BaseModel):
    name: str
    value: str
    description: str | None = None
    cron: str


class SecretCreateResponse(BaseModel):
    id: PydanticObjectId
    name: str
    cron: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
    )


class SecretListItem(BaseModel):
    id: PydanticObjectId
    name: str
    cron: str
    created_at: datetime
    updated_at: datetime
    is_active: bool

    model_config = ConfigDict(
        from_attributes=True,
    )


class SecretByIdResponse(BaseModel):
    secret: str

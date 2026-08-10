from datetime import datetime
from typing import Annotated

from beanie import Document, Indexed, Update, after_event
from pydantic import Field


class Secret(Document):
    name: Annotated[
        str, Indexed(unique=True), Field(..., description="The name of the secret")
    ]
    value: str = Field(..., description="The value of the secret")
    cron: str = Field(..., description="The cron schedule for the secret")
    description: str | None = Field(
        default=None, description="An optional description of the secret"
    )
    created_at: datetime = Field(
        default_factory=datetime.now,
        description="The creation timestamp of the secret",
    )
    updated_at: datetime = Field(
        default_factory=datetime.now,
        description="The last update timestamp of the secret",
    )

    class Settings:
        name = "secrets"

    @after_event(Update)
    def update_timestamp(self):
        self.updated_at = datetime.now()

import asyncio

import certifi
from beanie import init_beanie
from pymongo import AsyncMongoClient

uri = "mongodb+srv://myAtlasDBUser:pYBP3emlNfOZlUP4@myatlasclusteredu.8rtbi.mongodb.net?retryWrites=true&w=majority&appName=myAtlasClusterEdu"


async def init():
    # Create Async PyMongo client
    client = AsyncMongoClient(uri, tlsCAFile=certifi.where())

    # Initialize beanie with the Sample document class and a database
    await init_beanie(database=client.bukero)


if __name__ == "__main__":
    asyncio.run(init())

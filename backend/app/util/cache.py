import json
from app.core.redis import get_redis

async def get_cache(key:str):
    redis = get_redis()
    value = await redis.get(key)
    if value:
        return json.loads(value)
    return None

async def set_cache(key:str, value, ttl:int = 300):
    redis = get_redis()
    await redis.set(key, json.dumps(value), ex=ttl)

async def delete_cache(key:str):
    redis = get_redis()
    await redis.delete(key)

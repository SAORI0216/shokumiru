from redis.asyncio import Redis
import os

redis: Redis | None = None

def get_redis() -> Redis:
    if redis is None:
        raise RuntimeError("Redis is not initialized")
    return redis
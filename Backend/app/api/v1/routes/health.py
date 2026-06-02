from fastapi import APIRouter

router = APIRouter()

# healthcheck route

@router.get("/healthcheck")
async def healthcheck():
    return {
        "status": "ok",
        "message": "API is healthy"
    }
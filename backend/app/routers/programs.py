from ..schemas import ProgramPayload
from ..services.crud import build_crud_router

router = build_crud_router("programs", ProgramPayload, "/programs", "Programs")

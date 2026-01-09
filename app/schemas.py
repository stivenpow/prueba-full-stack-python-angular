from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class TaskBase(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = False

class TaskCreate(TaskBase):
    title: str  # El título es requerido al crear

class TaskUpdate(TaskBase):
    # Todos los campos son opcionales en una actualización
    pass

class Task(TaskBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True  # En Pydantic v2 se usa esto en lugar de orm_mode
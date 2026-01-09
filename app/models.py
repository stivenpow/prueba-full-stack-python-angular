from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, func
from .database import Base

class Task(Base):
    __tablename__ = "tasks"

    # Identificador único
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    
    # Título de la tarea (requerido)
    title = Column(String(255), nullable=False)
    
    # Descripción de la tarea (opcional)
    description = Column(Text, nullable=True)
    
    # Estado de completado (boolean, default: false)
    completed = Column(Boolean, default=False)
    
    # Fecha de creación
    created_at = Column(DateTime, server_default=func.now())
    
    # Fecha de última actualización
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
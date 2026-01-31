import React from 'react';
import type { Curso } from '../models/Curso';
import './CourseItem.css';

interface CourseItemProps {
    curso: Curso;
    onEditar: (curso: Curso) => void;
    onEliminar: (id: string) => void;
}

const CourseItem: React.FC<CourseItemProps> = ({ curso, onEditar, onEliminar }) => {
    return (
        <div className="course-item">
            {curso.imagen && (
                <div className="course-image">
                    <img src={curso.imagen} alt={curso.titulo} />
                </div>
            )}
            <div className="course-details">
                <h3>{curso.titulo}</h3>
                <p>{curso.descripcion}</p>
                <div className="course-meta">
                    <span>Alumnos: {curso.alumnos}</span>
                    <span>Calificación: {curso.califica}</span>
                </div>
                <div className="course-actions">
                    <button onClick={() => onEditar(curso)}>Editar</button>
                    <button onClick={() => onEliminar(curso._id!)}>Eliminar</button>
                </div>
            </div>
        </div>
    );
};

export default CourseItem;
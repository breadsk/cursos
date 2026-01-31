import React, { useState, useEffect } from 'react';
import { obtenerCursos, crearCurso, actualizarCurso, desactivarCurso } from '../services/api';
import type { Curso } from '../models/Curso';
import CourseForm from './CourseForm';
import CourseItem from './CourseItem';
import './CourseList.css';

interface CourseListProps {
    token: string;
}

const CourseList: React.FC<CourseListProps> = ({ token }) => {
    

    const [cursos, setCursos] = useState<Curso[]>([]);
    const [cursoEditando, setCursoEditando] = useState<Curso | null>(null);

    useEffect(() => {
        cargarCursos();
    }, []);

    const cargarCursos = async () => {
        try {
            const data = await obtenerCursos(token);
            setCursos(data);
        } catch (error) {
            console.error('Error al cargar cursos', error);
        }
    };

    const handleGuardarCurso = async (curso: Curso) => {
        try {
            if (curso._id) {
                // Actualizar
                await actualizarCurso(curso._id, curso, token);
            } else {
                // Crear
                await crearCurso(curso, token);
            }
            cargarCursos();
            setCursoEditando(null);
        } catch (error) {
            console.error('Error al guardar curso', error);
        }
    };

    const handleEditarCurso = (curso: Curso) => {
        setCursoEditando(curso);
    };

    const handleEliminarCurso = async (id: string) => {
        try {
            await desactivarCurso(id, token);
            cargarCursos();
        } catch (error) {
            console.error('Error al eliminar curso', error);
        }
    };

    return (
        <div className="course-container">
            <div className="course-form">
                <h2>{cursoEditando ? 'Editar Curso' : 'Nuevo Curso'}</h2>
                <CourseForm
                    curso={cursoEditando}
                    onGuardar={handleGuardarCurso}
                    onCancelar={() => setCursoEditando(null)}
                />
            </div>
            <div className="course-list">
                <h2>Lista de Cursos</h2>
                {cursos.map(curso => (
                    <CourseItem
                        key={curso._id}
                        curso={curso}
                        onEditar={handleEditarCurso}
                        onEliminar={handleEliminarCurso}
                    />
                ))}
            </div>
        </div>
    );
};

export default CourseList;
import React, { useState, useEffect } from 'react';
import type { Curso } from '../models/Curso';
import './CourseForm.css';

interface CourseFormProps {
    curso: Curso | null;
    onGuardar: (curso: Curso) => void;
    onCancelar: () => void;
}

const CourseForm: React.FC<CourseFormProps> = ({ curso, onGuardar, onCancelar }) => {
    const [titulo, setTitulo] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [imagen, setImagen] = useState('');

    useEffect(() => {
        if (curso) {
            setTitulo(curso.titulo);
            setDescripcion(curso.descripcion);
            setImagen(curso.imagen || '');
        } else {
            setTitulo('');
            setDescripcion('');
            setImagen('');
        }
    }, [curso]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const nuevoCurso: Curso = {
            _id: curso?._id,
            titulo,
            descripcion,
            imagen,            
        };
        onGuardar(nuevoCurso);
    };

    return (
        <form className="course-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="titulo">Título</label>
                <input
                    type="text"
                    id="titulo"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <label htmlFor="descripcion">Descripción</label>
                <textarea
                    id="descripcion"
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <label htmlFor="imagen">URL de la Imagen</label>
                <input
                    type="text"
                    id="imagen"
                    value={imagen}
                    onChange={(e) => setImagen(e.target.value)}
                />
            </div>
            <div className="form-actions">
                <button type="submit">Guardar</button>
                <button type="button" onClick={onCancelar}>Cancelar</button>
            </div>
        </form>
    );
};

export default CourseForm;
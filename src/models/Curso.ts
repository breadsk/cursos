

export interface Curso {
    _id?:string;
    titulo:string;//Este es el id del usuario    
    descripcion:string;
    estado?:boolean;
    imagen?:string;
    alumnos?:number;
    califica?:number;
}
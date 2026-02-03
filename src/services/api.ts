const API_URL = 'https://apirest-mongobd-4.onrender.com';
//const API_URL = 'http://localhost:5000';

export const login = async(email: string, password: string) => {
    try {
        const response = await fetch(`${API_URL}/api/auth`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        // Intenta obtener el texto de la respuesta primero
        const responseText = await response.text();
        let data;
        try {
            data = JSON.parse(responseText); // Intenta parsearla como JSON
        } catch (e) {
            // Si falla, lanza un error con el texto plano
            throw new Error(`La respuesta no es JSON válido: ${responseText}`);
        }

        // Ahora verifica si la respuesta HTTP fue exitosa
        if (!response.ok) {
            // Usa el mensaje del servidor si está disponible
            throw new Error(data.message || `Error ${response.status}: Error en el login`);
        }

        return data; // Si todo está bien, retorna los datos
    } catch (error) {
        console.error('Error detallado en login:', error);
        throw error;
    }
}

export const obtenerCursos = async(token: string) => {

    try {
        const response = await fetch(`${API_URL}/api/cursos`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
        });
        

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Error del servidor:", errorText);
            throw new Error(`Error al obtener los cursos: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
                
        if (Array.isArray(data)) {
            console.log(`Devolviendo array con ${data.length} cursos`);
            return data;
        }
                
        if (data && Array.isArray(data.data)) {
            console.log(`Devolviendo data.data con ${data.data.length} cursos`);
            return data.data;
        }
        
        
        if (data && Array.isArray(data.cursos)) {            
            return data.cursos;
        }
        
        
        if (data && Array.isArray(data.results)) {            
            return data.results;
        }

        // Si es un objeto vacío o no tiene array
        console.warn("La API no devolvió un array. Datos recibidos:", data);
        
        // Si tiene un mensaje de éxito pero sin datos
        if (data && data.success) {
            console.log("La API reportó éxito pero sin datos array");
            return [];
        }

        // Por defecto, devolver array vacío
        return [];

    } catch (error) {
        console.error("Error completo en obtenerCursos:", error);
        throw error;
    }
}

export const crearCurso = async(curso: any, token: string) => {
    
    try {
        const response = await fetch(`${API_URL}/api/cursos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            },
            body: JSON.stringify(curso),
        });
        

        // Si la respuesta no es exitosa, intenta obtener el mensaje de error
        if (!response.ok) {
            let errorMsg = `Error ${response.status}: `;
            try {
                const errorData = await response.json();
                errorMsg += errorData.message || JSON.stringify(errorData);
            } catch (e) {
                // Si no se puede parsear como JSON, obtener el texto
                const text = await response.text();
                errorMsg += text || response.statusText;
            }            
            throw new Error(errorMsg);
        }

        const data = await response.json();
        console.log('✅ Curso creado exitosamente:', data);
        return data;
        
    } catch (error) {
        console.error('💥 Error en crearCurso:', error);
        throw error;
    }
}

export const actualizarCurso = async(id: string, curso: any, token: string) => {
    const response = await fetch(`${API_URL}/api/curso/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(curso),
    });

    if (!response.ok) {
        throw new Error('Error al actualizar curso');
    }

    return await response.json();
}

export const desactivarCurso = async(id: string, token: string) => {
    const response = await fetch(`${API_URL}/api/curso/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Error al desactivar curso');
    }

    return await response.json();
}
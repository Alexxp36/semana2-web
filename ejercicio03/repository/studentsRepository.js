let students = [
    { 
        id: 1, 
        name: "Juan Pérez", 
        grade: 20, 
        age: 23, 
        email: "juan.perez@ejemplo.com", 
        phone: "+51 987654321",
        enrollmentNumber: "2025001",
        course: "Diseño y Desarrollo de Software C24",
        year: 3,
        subjects: ["Algoritmos", "Bases de Datos", "Redes"],
        gpa: 3.8,
        status: "Activo",
        admissionDate: "2022-03-01"
    }
];

function getAll() { return students; }

function getById(id) { return students.find(s => s.id === id); }

// TAREA: Función para listar por estado
function getByStatus(status) {
    return students.filter(s => s.status.toLowerCase() === status.toLowerCase());
}

// TAREA: Función para listar por promedio (GPA) igual o mayor
function getByGrade(minGpa) {
    return students.filter(s => s.gpa >= minGpa);
}

function create(student) {
    const lastId = students.length > 0 ? Math.max(...students.map(s => s.id)) : 0;
    student.id = lastId + 1;
    students.push(student);
    return student;
}

function update(id, updateData) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        students[index] = { ...students[index], ...updateData };
        return students[index];
    }
    return null;
}

function remove(id) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) return students.splice(index, 1)[0];
    return null;
}

module.exports = { getAll, getById, create, update, remove, getByStatus, getByGrade };
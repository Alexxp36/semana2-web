const http = require("http");
const repo = require("./repository/studentsRepository");

const PORT = 4000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    const { method, url } = req;

    // 1. GET /students
    if (url === "/students" && method === "GET") {
        res.end(JSON.stringify(repo.getAll()));
    }

    // 2. TAREA: POST /ListByStatus
    else if (url === "/ListByStatus" && method === "POST") {
        let body = "";
        req.on("data", chunk => (body += chunk));
        req.on("end", () => {
            try {
                const { status } = JSON.parse(body || "{}");
                if (!status) {
                    res.statusCode = 400;
                    return res.end(JSON.stringify({ error: "Debe proporcionar un 'status' en el JSON" }));
                }
                res.end(JSON.stringify(repo.getByStatus(status)));
            } catch (e) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: "JSON inválido o vacío" }));
            }
        });
    }

    // 3. TAREA: POST /ListByGrade
    else if (url === "/ListByGrade" && method === "POST") {
        let body = "";
        req.on("data", chunk => (body += chunk));
        req.on("end", () => {
            try {
                const { gpa } = JSON.parse(body || "{}");
                if (gpa === undefined) {
                    res.statusCode = 400;
                    return res.end(JSON.stringify({ error: "Debe proporcionar un 'gpa' en el JSON" }));
                }
                res.end(JSON.stringify(repo.getByGrade(gpa)));
            } catch (e) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: "JSON inválido o vacío" }));
            }
        });
    }

    // 4. POST /students (CON VALIDACIÓN)
    else if (url === "/students" && method === "POST") {
        let body = "";
        req.on("data", chunk => (body += chunk));
        req.on("end", () => {
            try {
                const data = JSON.parse(body || "{}");
                
                // TAREA: Validación de campos obligatorios
                if (!data.name || !data.email || !data.course || !data.phone) {
                    res.statusCode = 400;
                    return res.end(JSON.stringify({ 
                        error: "Faltan datos: name, email, course y phone son obligatorios." 
                    }));
                }

                const newStudent = repo.create(data);
                res.statusCode = 201;
                res.end(JSON.stringify(newStudent));
            } catch (e) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: "JSON inválido o vacío" }));
            }
        });
    }

    // 5. PUT /students/:id (ACTUALIZADO)
    else if (url.startsWith("/students/") && method === "PUT") {
        const id = parseInt(url.split("/")[2]);
        let body = "";
        req.on("data", chunk => (body += chunk));
        req.on("end", () => {
            try {
                const updated = repo.update(id, JSON.parse(body || "{}"));
                if (updated) res.end(JSON.stringify(updated));
                else {
                    res.statusCode = 404;
                    res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
                }
            } catch (e) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: "JSON inválido o vacío" }));
            }
        });
    }

    // Ruta por defecto para 404
    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Ruta no encontrada" }));
    }
});

server.listen(PORT, () => console.log(`Servidor API en puerto ${PORT}`));
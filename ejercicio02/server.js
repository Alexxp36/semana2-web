const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

const server = http.createServer((req, res) => {
    let templateName = "";
    let data = {};

    // Lógica de Enrutamiento
    if (req.url === "/") {
        templateName = "home.hbs";
        data = {
            title: "Inicio - Laboratorio",
            welcomeMessage: "Bienvenido al sistema de gestión",
            day: new Date().toLocaleDateString("es-PE"),
            students: ["Ana", "Luis", "Pedro", "María"]
        };
    } else if (req.url === "/about") {
        templateName = "about.hbs";
        data = {
            curso: "Desarrollo de Aplicaciones Web",
            profesor: "Ing. Juan Pérez",
            fecha: new Date().toLocaleDateString()
        };
    } else if (req.url === "/students") {
        templateName = "students.hbs";
        // Lista de objetos para evaluar la nota > 15
        const alumnos = [
            { nombre: "Ana", nota: 18 },
            { nombre: "Luis", nota: 12 },
            { nombre: "Pedro", nota: 16 },
            { nombre: "María", nota: 14 }
        ];
        
        // Agregamos una propiedad booleana para el #if de Handlebars
        data.listaEstudiantes = alumnos.map(a => ({
            ...a,
            sobresaliente: a.nota > 15
        }));
    }

    if (templateName) {
        const filePath = path.join(__dirname, "views", templateName);
        fs.readFile(filePath, "utf8", (err, content) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error cargando la vista");
            }
            const template = handlebars.compile(content);
            res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            res.end(template(data));
        });
    } else {
        res.writeHead(404);
        res.end("<h1>404 - No encontrado</h1>");
    }
});

server.listen(PORT, () => {
    console.log(`Servidor listo en: http://localhost:${PORT}`);
    console.log(`Prueba las rutas: /about y /students`);
});
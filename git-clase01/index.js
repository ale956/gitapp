import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = 3000;

// Configuración para obtener la ruta absoluta en módulos de ES (ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Los middlewares (como static) van DESPUÉS de definir 'app'
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.send('<h1>Hola Mundo - Bienvenido a la clase de GIT </h1>');
});

app.get('/ecommerce', (req, res) => {
  // 2. res.sendFile requiere una ruta absoluta
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/hola', (req, res) => {
  res.send('<h1>Hola Mundo</h1>');
});

// 3. Usar backticks (``) para que ${port} funcione
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
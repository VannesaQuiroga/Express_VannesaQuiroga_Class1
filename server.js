const express = require('express');
const app = express();
const PORT = 3000;

// Creamos una ruta básica para comprobar que responde
app.get('/', (req, res) => {
  res.send('¡El servidor Node.js con Express está funcionando!');
});

// Levantamos el servidor en el puerto indicado
app.listen(PORT, () => {
  console.log(`Script Servidor Node.js Levantado.`);
  console.log(`Código en server.js libre de errores sintácticos corriendo en puerto ${PORT}.`);
});

// Abrimos el navegador e ingresamos a http://localhost:3000 //
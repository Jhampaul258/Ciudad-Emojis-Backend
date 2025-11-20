const { put } = require('@vercel/blob');

module.exports = async (request, response) => {
  console.log("--- [INICIO] Solicitud recibida en /api/upload ---");

  try {
    // 1. Verificamos si request.body existe
    if (!request.body) {
      console.error("ERROR: El cuerpo de la solicitud (body) está vacío o es nulo.");
      return response.status(400).json({ error: 'El cuerpo de la solicitud está vacío.' });
    }

    // 2. Extraemos datos y logueamos qué llegó (sin loguear todo el base64 gigante)
    const { fileName, fileBase64 } = request.body;

    console.log(`Dato 'fileName': ${fileName}`);
    
    if (fileBase64) {
      console.log(`Dato 'fileBase64': Recibido (Longitud: ${fileBase64.length} caracteres)`);
    } else {
      console.error("ERROR: Dato 'fileBase64' es undefined o nulo.");
    }

    // 3. Validación explícita
    if (!fileName || !fileBase64) {
      console.error("ERROR: Faltan campos obligatorios.");
      return response.status(400).json({ 
        error: 'Faltan datos: se requiere "fileName" y "fileBase64".',
        recibido: { fileName: !!fileName, fileBase64: !!fileBase64 }
      });
    }

    // 4. Conversión a Buffer
    console.log("Procesando: Convirtiendo Base64 a Buffer...");
    const buffer = Buffer.from(fileBase64, 'base64');
    console.log(`Buffer creado exitosamente. Tamaño en bytes: ${buffer.length}`);

    // 5. Intento de subida a Vercel Blob
    console.log(`Intentando subir archivo '${fileName}' a Vercel Blob...`);
    
    // Verificamos si el token existe (solo para debug, no imprimir el token real por seguridad)
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      console.error("ERROR CRÍTICO: La variable de entorno BLOB_READ_WRITE_TOKEN no está definida en Vercel.");
      throw new Error("Configuración del servidor incompleta (Falta Token)");
    }

    const blob = await put(`files/${fileName}`, buffer, {
      access: 'public',
      addRandomSuffix: true // Evita conflictos de nombres
    });

    console.log("--- [ÉXITO] Archivo subido correctamente ---");
    console.log("URL generada:", blob.url);

    return response.status(200).json(blob);

  } catch (error) {
    console.error("--- [ERROR CRÍTICO 500] ---");
    console.error("Mensaje de error:", error.message);
    console.error("Stack Trace:", error.stack);

    // Devolvemos el detalle del error al cliente para que lo veas en tu log de Android también
    return response.status(500).json({ 
      error: 'Error interno del servidor', 
      details: error.message,
      stack: error.stack 
    });
  }
};
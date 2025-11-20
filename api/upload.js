// api/upload.js
const { put } = require('@vercel/blob');

module.exports = async (request, response) => {
  try {
    // 1. Recibimos el nombre Y el contenido en Base64 desde la App
    const { fileName, fileBase64 } = request.body;

    if (!fileName || !fileBase64) {
      return response.status(400).json({ error: 'Faltan datos: se requiere "fileName" y "fileBase64".' });
    }

    // 2. Convertimos el texto Base64 de vuelta a archivo (Buffer)
    const buffer = Buffer.from(fileBase64, 'base64');

    // 3. Subimos el archivo real a Vercel Blob
    const blob = await put(`files/${fileName}`, buffer, {
      access: 'public',
      // addRandomSuffix: true // (Opcional) Añade caracteres al final para evitar duplicados
    });

    // 4. Devolvemos el objeto blob (que contiene la 'url' final)
    return response.status(200).json(blob);

  } catch (error) {
    console.error(error);
    return response.status(500).json({ error: error.message });
  }
};
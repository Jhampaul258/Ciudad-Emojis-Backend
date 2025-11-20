// api/upload.js
const { put } = require('@vercel/blob');

module.exports = async (request, response) => {
  try {
    // 1. Recibimos el nombre Y el contenido en Base64
    const { fileName, fileBase64 } = request.body;

    if (!fileName || !fileBase64) {
      return response.status(400).json({ error: 'Faltan datos: se requiere "fileName" y "fileBase64".' });
    }

    // 2. Convertimos el Base64 a Buffer
    const buffer = Buffer.from(fileBase64, 'base64');

    // 3. Subimos el archivo directamente a Vercel Blob
    const options = {
      access: 'public',
      contentType: 'image/png' // Opcional: ayuda a que se vea bien en navegador
    };

    const blob = await put(`files/${fileName}`, buffer, options);

    // 4. Devolvemos la metadata del archivo subido (url, pathname, etc.)
    return response.status(200).json(blob);

  } catch (error) {
    console.error(error);
    return response.status(500).json({ error: error.message });
  }
};
// Importa el SDK de Vercel Blob
// Usamos 'require' en lugar de 'import' para JavaScript simple
const { put } = require('@vercel/blob');

// Esta es la función que se ejecuta en Vercel
module.exports = async (request, response) => {
  try {
    // 1. Obtiene el nombre del archivo del JSON que envía tu app KMP
    const { fileName } = request.body;

    if (!fileName) {
      return response.status(400).json({ error: 'No se proporcionó "fileName".' });
    }

    // 2. Opciones de subida
    const options = {
      access: 'public', // 'public' para que la imagen se pueda ver
    };

    // 3. Pide a Vercel Blob que genere la URL de subida
    // El 'request.body' para 'put' debe ser "" (vacío)
    const blob = await put(`files/${fileName}`, '', options);

    // 4. Devuelve la respuesta a tu app KMP
    return response.status(200).json(blob);

  } catch (error) {
    return response.status(500).json({ error: error.message });
  }
};
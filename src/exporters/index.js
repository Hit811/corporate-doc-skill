/**
 * Exporters para diferentes destinos
 */

const exporters = {
  /**
   * Guardar en sistema de archivos local
   */
  filesystem: async (buffer, { filename }) => {
    const fs = require('fs');
    const path = require('path');
    
    if (!filename) throw new Error('Filename is required for filesystem export');
    
    const fullPath = path.resolve(filename);
    fs.writeFileSync(fullPath, buffer);
    
    return { 
      success: true, 
      path: fullPath, 
      size: buffer.length,
      type: 'filesystem'
    };
  },

  /**
   * Exportar como base64 (para APIs/web)
   */
  base64: (buffer) => {
    return {
      success: true,
      data: buffer.toString('base64'),
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      type: 'base64'
    };
  },

  /**
   * Exportar a AWS S3 (requiere @aws-sdk/client-s3)
   */
  s3: async (buffer, { bucket, key, acl = 'private' }) => {
    if (!bucket || !key) {
      throw new Error('Bucket and key are required for S3 export');
    }
    
    try {
      const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
      const s3 = new S3Client({});
      
      await s3.send(new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: buffer,
        ContentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ACL: acl
      }));
      
      return {
        success: true,
        url: `https://${bucket}.s3.amazonaws.com/${key}`,
        bucket,
        key,
        type: 's3'
      };
    } catch (error) {
      throw new Error(`S3 export failed: ${error.message}`);
    }
  },

  /**
   * Exportar como stream (para respuestas HTTP)
   */
  stream: (buffer) => {
    const { Readable } = require('stream');
    const stream = new Readable();
    stream.push(buffer);
    stream.push(null);
    
    return {
      success: true,
      stream,
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': 'attachment; filename="document.docx"'
      },
      type: 'stream'
    };
  }
};

module.exports = exporters;

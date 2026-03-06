const express = require('express');
const multer = require('multer');
const { S3Client, PutObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });
const s3 = new S3Client({ region: 'us-east-1' });

router.post('/:userId', upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const s3Key = `profile-pics/user-${req.params.userId}.jpg`;

    // Upload to S3
    await s3.send(new PutObjectCommand({
      Bucket: process.env.S3_BUCKET,
      Key: s3Key,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    }));

    // Save key to RDS
    const pool = require('./db');
    await pool.query('UPDATE users SET profile_pic = ? WHERE id = ?', [s3Key, req.params.userId]);

    // Get viewable URL
    const viewUrl = await getSignedUrl(s3,
      new GetObjectCommand({ Bucket: process.env.S3_BUCKET, Key: s3Key }),
      { expiresIn: 3600 }
    );

    res.json({ success: true, viewUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

const { S3Client, PutObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const s3 = new S3Client({ region: 'ap-south-1' }); // use your region
const BUCKET = process.env.S3_BUCKET;

// Upload buffer to S3
async function uploadToS3(key, buffer, mimetype) {
  await s3.send(new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    Body: buffer,
    ContentType: mimetype
  }));
  return key;
}

// Generate a temporary URL to view the file (1 hour)
async function getPresignedUrl(key) {
  return getSignedUrl(s3, new GetObjectCommand({ Bucket: BUCKET, Key: key }), { expiresIn: 3600 });
}

module.exports = { uploadToS3, getPresignedUrl };

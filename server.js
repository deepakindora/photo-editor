import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
import axios from 'axios';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Log Cloudinary configuration
console.log('Cloudinary Configuration:', {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY ? '***' : 'missing',
  api_secret: process.env.CLOUDINARY_API_SECRET ? '***' : 'missing'
});

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Upload endpoint
app.post('/api/upload', upload.single('image'), async (req, res) => {
  try {
    console.log('File received:', req.file);
    if (!req.file) {
      throw new Error('No file uploaded');
    }
    console.log('Attempting to upload to Cloudinary:', req.file.path);
    const result = await cloudinary.uploader.upload(req.file.path);
    console.log('Cloudinary upload result:', result);
    // Clean up the uploaded file
    fs.unlinkSync(req.file.path);
    res.json({ url: result.secure_url });
  } catch (error) {
    console.error('Upload error details:', error.message);
    if (error.http_code) {
      console.error('Cloudinary error code:', error.http_code);
    }
    res.status(500).json({ error: 'Failed to upload image', details: error.message });
  }
});

// Remove background endpoint
app.post('/api/remove-background', async (req, res) => {
  try {
    const { imageUrl } = req.body;
    const response = await axios({
      method: 'post',
      url: 'https://api.remove.bg/v1.0/removebg',
      data: {
        image_url: imageUrl,
        size: 'auto'
      },
      headers: {
        'X-Api-Key': process.env.REMOVE_BG_API_KEY
      },
      responseType: 'arraybuffer'
    });

    const result = await cloudinary.uploader.upload(
      "data:image/png;base64," + Buffer.from(response.data).toString('base64')
    );

    res.json({ url: result.secure_url });
  } catch (error) {
    console.error('Background removal error:', error);
    res.status(500).json({ error: 'Failed to remove background' });
  }
});

// Remove object endpoint
app.post('/api/remove-object', async (req, res) => {
  try {
    const { imageUrl, coordinates } = req.body;
    
    // Upload to Cloudinary with AI background removal
    const result = await cloudinary.uploader.upload(imageUrl, {
      background_removal: "generative_fill",
      removal_by_coordinates: coordinates
    });

    res.json({ url: result.secure_url });
  } catch (error) {
    console.error('Object removal error:', error);
    res.status(500).json({ error: 'Failed to remove object' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 
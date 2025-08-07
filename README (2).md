# Photo Editor Web Application

A React-based web application for photo editing with features like background removal and object removal.

## Features

- Upload photos via drag & drop or file selection
- Remove background from images using Remove.bg API
- Remove objects from images using Cloudinary's AI capabilities
- Modern and responsive UI using Material-UI

## Prerequisites

- Node.js (v14 or higher)
- NPM (v6 or higher)
- Cloudinary account
- Remove.bg API key

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=5000
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   REMOVE_BG_API_KEY=your_remove_bg_api_key
   ```

4. Start the backend server:
   ```bash
   node server.js
   ```

5. Start the frontend development server:
   ```bash
   npm run dev
   ```

6. Open your browser and navigate to `http://localhost:5173`

## Usage

1. Upload an image using drag & drop or the file upload button
2. Use the "Remove Background" button to remove the image background
3. Use the "Remove Object" button to enter selection mode and draw a rectangle around the object you want to remove
4. Click "Upload New Image" to start over with a new image

## Technologies Used

- React
- Vite
- Material-UI
- Express.js
- Cloudinary
- Remove.bg API
- Axios

## API Keys

You'll need to sign up for the following services and obtain API keys:

1. [Cloudinary](https://cloudinary.com/users/register/free) - For image hosting and object removal
2. [Remove.bg](https://www.remove.bg/api) - For background removal

## License

MIT 
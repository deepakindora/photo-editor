import { useState } from 'react'
import { Box, Button, Typography } from '@mui/material'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import axios from 'axios'

const PhotoUpload = ({ onUpload, onError }) => {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const files = e.dataTransfer.files
    if (files && files[0]) {
      await handleFile(files[0])
    }
  }

  const handleChange = async (e) => {
    const files = e.target.files
    if (files && files[0]) {
      await handleFile(files[0])
    }
  }

  const handleFile = async (file) => {
    if (!file.type.startsWith('image/')) {
      onError('Please upload an image file')
      return
    }

    const formData = new FormData()
    formData.append('image', file)

    try {
      const response = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      onUpload(response.data.url)
    } catch (error) {
      onError('Failed to upload image')
    }
  }

  return (
    <Box
      sx={{
        border: '2px dashed #ccc',
        borderRadius: 2,
        p: 4,
        textAlign: 'center',
        backgroundColor: dragActive ? '#f0f0f0' : 'transparent',
        transition: 'background-color 0.3s ease'
      }}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleChange}
        style={{ display: 'none' }}
        id="image-upload"
      />
      <label htmlFor="image-upload">
        <Button
          component="span"
          variant="contained"
          startIcon={<CloudUploadIcon />}
          sx={{ mb: 2 }}
        >
          Choose File
        </Button>
      </label>
      <Typography>
        or drag and drop your image here
      </Typography>
    </Box>
  )
}

export default PhotoUpload 
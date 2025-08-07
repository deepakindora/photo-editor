import { useState } from 'react'
import { Container, Box, Typography, Button, CircularProgress } from '@mui/material'
import PhotoUpload from './components/PhotoUpload'
import PhotoEditor from './components/PhotoEditor'
import './App.css'

function App() {
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleImageUpload = (imageUrl) => {
    setImage(imageUrl)
    setError(null)
  }

  const handleError = (errorMessage) => {
    setError(errorMessage)
    setLoading(false)
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Photo Editor
        </Typography>
        
        {error && (
          <Typography color="error" sx={{ mb: 2 }}>
            {error}
          </Typography>
        )}

        {!image ? (
          <PhotoUpload onUpload={handleImageUpload} onError={handleError} />
        ) : (
          <PhotoEditor 
            image={image} 
            onReset={() => setImage(null)}
            setLoading={setLoading}
            onError={handleError}
          />
        )}

        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
            <CircularProgress />
          </Box>
        )}
      </Box>
    </Container>
  )
}

export default App 
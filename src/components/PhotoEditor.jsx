import { useState, useRef } from 'react'
import { Box, Button, ButtonGroup } from '@mui/material'
import axios from 'axios'

const PhotoEditor = ({ image, onReset, setLoading, onError }) => {
  const [editedImage, setEditedImage] = useState(image)
  const [isSelecting, setIsSelecting] = useState(false)
  const [selectionStart, setSelectionStart] = useState(null)
  const [selectionEnd, setSelectionEnd] = useState(null)
  const imageRef = useRef(null)

  const handleRemoveBackground = async () => {
    setLoading(true)
    try {
      const response = await axios.post('http://localhost:5000/api/remove-background', {
        imageUrl: editedImage
      })
      setEditedImage(response.data.url)
    } catch (error) {
      onError('Failed to remove background')
    }
    setLoading(false)
  }

  const startSelection = (e) => {
    if (!isSelecting) return

    const rect = imageRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    setSelectionStart({ x, y })
    setSelectionEnd({ x, y })
  }

  const updateSelection = (e) => {
    if (!isSelecting || !selectionStart) return

    const rect = imageRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    setSelectionEnd({ x, y })
  }

  const endSelection = async () => {
    if (!isSelecting || !selectionStart || !selectionEnd) return

    setIsSelecting(false)
    setLoading(true)

    const coordinates = {
      x1: Math.min(selectionStart.x, selectionEnd.x),
      y1: Math.min(selectionStart.y, selectionEnd.y),
      x2: Math.max(selectionStart.x, selectionEnd.x),
      y2: Math.max(selectionStart.y, selectionEnd.y)
    }

    try {
      const response = await axios.post('http://localhost:5000/api/remove-object', {
        imageUrl: editedImage,
        coordinates
      })
      setEditedImage(response.data.url)
    } catch (error) {
      onError('Failed to remove object')
    }

    setSelectionStart(null)
    setSelectionEnd(null)
    setLoading(false)
  }

  return (
    <Box sx={{ position: 'relative' }}>
      <Box
        ref={imageRef}
        component="img"
        src={editedImage}
        alt="Edited photo"
        sx={{
          maxWidth: '100%',
          height: 'auto',
          cursor: isSelecting ? 'crosshair' : 'default'
        }}
        onMouseDown={startSelection}
        onMouseMove={updateSelection}
        onMouseUp={endSelection}
      />
      
      {isSelecting && selectionStart && selectionEnd && (
        <Box
          sx={{
            position: 'absolute',
            left: Math.min(selectionStart.x, selectionEnd.x),
            top: Math.min(selectionStart.y, selectionEnd.y),
            width: Math.abs(selectionEnd.x - selectionStart.x),
            height: Math.abs(selectionEnd.y - selectionStart.y),
            border: '2px solid #1976d2',
            backgroundColor: 'rgba(25, 118, 210, 0.1)',
            pointerEvents: 'none'
          }}
        />
      )}

      <ButtonGroup sx={{ mt: 2 }} variant="contained">
        <Button onClick={handleRemoveBackground}>
          Remove Background
        </Button>
        <Button
          onClick={() => setIsSelecting(!isSelecting)}
          color={isSelecting ? 'secondary' : 'primary'}
        >
          {isSelecting ? 'Cancel Selection' : 'Remove Object'}
        </Button>
        <Button onClick={onReset}>
          Upload New Image
        </Button>
      </ButtonGroup>
    </Box>
  )
}

export default PhotoEditor 
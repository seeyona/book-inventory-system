import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem
} from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';

const EditBookModal = ({ book, open, onClose, onBookUpdated }) => {
  const [editedBook, setEditedBook] = React.useState(book);
  const genres = ['Fiction', 'Non-fiction', 'Science', 'Technology', 'History', 'Biography'];

  React.useEffect(() => {
    setEditedBook(book);
  }, [book]);

  const handleChange = (e) => {
    setEditedBook({
      ...editedBook,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.put(`/api/books/${book._id}`, editedBook);
      toast.success('Book updated successfully!');
      onBookUpdated(response.data);
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error updating book');
    }
  };

  if (!book) return null;

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Edit Book</DialogTitle>
      <DialogContent>
        <TextField
          margin="dense"
          name="title"
          label="Title"
          fullWidth
          value={editedBook?.title || ''}
          onChange={handleChange}
        />
        <TextField
          margin="dense"
          name="author"
          label="Author"
          fullWidth
          value={editedBook?.author || ''}
          onChange={handleChange}
        />
        <TextField
          select
          margin="dense"
          name="genre"
          label="Genre"
          fullWidth
          value={editedBook?.genre || ''}
          onChange={handleChange}
        >
          {genres.map((genre) => (
            <MenuItem key={genre} value={genre}>
              {genre}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          margin="dense"
          name="price"
          label="Price"
          type="number"
          fullWidth
          value={editedBook?.price || ''}
          onChange={handleChange}
        />
        <TextField
          margin="dense"
          name="stock"
          label="Stock"
          type="number"
          fullWidth
          value={editedBook?.stock || ''}
          onChange={handleChange}
        />
        <TextField
          margin="dense"
          name="publishedYear"
          label="Published Year"
          type="number"
          fullWidth
          value={editedBook?.publishedYear || ''}
          onChange={handleChange}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} color="primary">
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditBookModal;
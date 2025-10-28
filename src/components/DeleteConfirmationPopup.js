import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography
} from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';

const DeleteConfirmationPopup = ({ book, open, onClose, onBookDeleted }) => {
  const handleDelete = async () => {
    try {
      await axios.delete(`/api/books/${book._id}`);
      toast.success('Book deleted successfully!');
      onBookDeleted(book._id);
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error deleting book');
    }
  };

  if (!book) return null;

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Delete Book</DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to delete "{book.title}"?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleDelete} color="error">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationPopup;
import React, { useState } from 'react';
import { Box, Button, TextField, MenuItem, Typography } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddBookForm = ({ onBookAdded }) => {
  const [book, setBook] = useState({
    title: '',
    author: '',
    genre: '',
    price: '',
    stock: '',
    publishedYear: ''
  });

  const genres = ['Fiction', 'Non-fiction', 'Science', 'Technology', 'History', 'Biography'];

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/books', book);
      toast.success('Book added successfully!');
      onBookAdded(response.data);
      setBook({ title: '', author: '', genre: '', price: '', stock: '', publishedYear: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error adding book');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        Add New Book
      </Typography>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { md: '1fr 1fr' } }}>
        <TextField
          required
          name="title"
          label="Title"
          value={book.title}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          required
          name="author"
          label="Author"
          value={book.author}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          required
          select
          name="genre"
          label="Genre"
          value={book.genre}
          onChange={handleChange}
          fullWidth
        >
          {genres.map((genre) => (
            <MenuItem key={genre} value={genre}>
              {genre}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          required
          name="price"
          label="Price"
          type="number"
          value={book.price}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          required
          name="stock"
          label="Stock"
          type="number"
          value={book.stock}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          name="publishedYear"
          label="Published Year"
          type="number"
          value={book.publishedYear}
          onChange={handleChange}
          fullWidth
        />
      </Box>
      <Button
        type="submit"
        variant="contained"
        color="primary"
        sx={{ mt: 3 }}
      >
        Add Book
      </Button>
    </Box>
  );
};

export default AddBookForm;
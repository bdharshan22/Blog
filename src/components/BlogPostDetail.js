import React from 'react';
import {Box, Typography, Card, CardMedia, Chip,Button}from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

// Blog post data (could be fetched from API in real app)
const BLOG_POSTS = [
  {
    id: 1,
    title: 'Title of the post',
    image:
      'https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp',
    publishedBy: 'John Doe',
    date: 'December 15, 2023',
    topic: 'Technology',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ' +
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ' +
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ' +
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
  },
  {
    id: 2,
    title: 'Another Blog Post',
    image:
      'https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp',
    publishedBy: 'Jane Smith',
    date: 'December 16, 2023',
    topic: 'Lifestyle',
    description:
      'Another detailed description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
  },
  {
    id: 3,
    title: 'Third Blog Post',
    image:
      'https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp',
    publishedBy: 'Mike Johnson',
    date: 'December 17, 2023',
    topic: 'Travel',
    description:
      'Third detailed description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
  },
  {
    id: 4,
    title: 'Fourth Blog Post',
    image:
      'https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp',
    publishedBy: 'Sarah Wilson',
    date: 'December 18, 2023',
    topic: 'Health',
    description:
      'Fourth detailed description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
  }
];

const BlogPostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the post by ID
  const post = BLOG_POSTS.find((p) => p.id === Number(id));

  // If post is not found
  if (!post) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h6" color="error">
          Post not found
        </Typography>
        <Button
          sx={{ mt: 2 }}
          variant="outlined"
          onClick={() => navigate('/')}
        >
          ← Back to Blog
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        backgroundColor: '#f4f4f4',
        minHeight: '100vh',
        p: { xs: 2, md: 4 }
      }}
    >
      <Card
        sx={{
          maxWidth: 800,
          mx: 'auto',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          borderRadius: 2,
          overflow: 'hidden'
        }}
      >
        <CardMedia
          component="img"
          height="400"
          image={post.image}
          alt={post.title}
          sx={{ objectFit: 'cover' }}
        />

        <Box sx={{ p: { xs: 2, md: 4 } }}>
          {/* Post meta */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            <Chip label={post.topic} color="primary" size="small" />
            <Typography variant="body2" color="text.secondary">
              Published by {post.publishedBy} • {post.date}
            </Typography>
          </Box>

          {/* Post title */}
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: 'bold',
              color: '#333',
              mb: 3
            }}
          >
            {post.title}
          </Typography>

          {/* Post description */}
          <Typography
            variant="body1"
            sx={{
              lineHeight: 1.8,
              color: '#555',
              fontSize: '1.1rem',
              textAlign: 'justify'
            }}
          >
            {post.description}
          </Typography>

          {/* Back button */}
          <Box sx={{ mt: 4, pt: 2, borderTop: '1px solid #eee' }}>
            <Button
              variant="outlined"
              onClick={() => navigate('/')}
              sx={{ textTransform: 'none' }}
            >
              ← Back to Blog
            </Button>
          </Box>
        </Box>
      </Card>
    </Box>
  );
};

export default BlogPostDetail;

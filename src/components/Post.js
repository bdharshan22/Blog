import React from 'react';
import { Button, Card, CardActions, CardContent, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Post = () => {
  const navigate = useNavigate();

  // Centralized blog post data
  const blogPosts = [
    {
      id: 1,
      title: 'Title of the post',
      description:
        'Description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...',
      image:
        'https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp',
    },
    {
      id: 2,
      title: 'Another Blog Post',
      description:
        'Another description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...',
      image:
        'https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp',
    },
    {
      id: 3,
      title: 'Third Blog Post',
      description:
        'Third description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...',
      image:
        'https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp',
    },
    {
      id: 4,
      title: 'Fourth Blog Post',
      description:
        'Fourth description of the post Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...',
      image:
        'https://wallpapers.com/images/high/beautiful-fall-pictures-mvzy07he5bzbcpqq.webp',
    },
  ];

  return (
    <Box sx={{ backgroundColor: '#f4f4f4', padding: '20px' }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '20px',
        }}
      >
        {blogPosts.map((post) => (
          <Card
            key={post.id}
            sx={{
              maxWidth: 400,
              margin: '0 auto',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              borderRadius: '8px',
              transition: 'transform 0.3s ease-in-out',
              '&:hover': { transform: 'translateY(-5px)' },
            }}
          >
            <Box
              component="img"
              sx={{ height: 200, width: '100%', objectFit: 'cover' }}
              src={post.image}
              alt={post.title}
            />
            <CardContent>
              <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                {post.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {post.description}
              </Typography>
            </CardContent>
            <CardActions sx={{ padding: '0 16px 16px 16px' }}>
              <Button
                size="small"
                variant="contained"
                color="primary"
                onClick={() => navigate(`/post/${post.id}`)}
              >
                Read More
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Post;

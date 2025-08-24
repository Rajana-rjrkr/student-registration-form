import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <Link to={'/'}>
                <Box component='img' src="https://thuna.keralapolice.gov.in/6bfe007f1bb70c9613d783078256812f.png" alt="school-logo" sx={{ width: { xs: 60, sm: 80, md: 95 }, height: "auto" }} />
              </Link>
            </IconButton>
            <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontSize: { xs: "0.9rem", sm: "1.2rem", md: "1.5rem" }, fontWeight: 500, lineHeight: 1.3, }}>
              Higher Secondary Education Kerala <br /> കേരള ഹയർ സെക്കൻഡറി വിദ്യാഭ്യാസം
            </Typography>
            <Link to={'/'} style={{ textDecoration: 'none', color: 'white' }}><Button color="inherit" sx={{ fontSize: { xs: "0.7rem", sm: "0.9rem", md: "1rem" }, px: { xs: 1, sm: 2 } }}>Home</Button></Link>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  )
}

export default Header

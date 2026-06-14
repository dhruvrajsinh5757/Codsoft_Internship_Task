import { useState, Fragment } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Control from '../Controls/Control';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import Form from '../Search-Bar/Form';
import { Link } from 'react-router-dom';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'Men', path: '/category/men' },
  { label: 'Women', path: '/category/women' },
  { label: 'Kids', path: '/category/kids' },
];

const DrawerNav = () => {
  const [state, setState] = useState({ left: false });

  const toggleDrawer = (anchor, open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setState({ ...state, [anchor]: open });
  };

  const list = (anchor) => (
    <Box
      sx={{
        width: 280,
        background: 'var(--surface)',
        height: '100%',
        color: 'var(--text)',
      }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <Box sx={{ p: 2.5, borderBottom: '1px solid var(--border)' }}>
        <Box sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.4rem', fontWeight: 700, letterSpacing: '0.2em' }}>
          SHEMA
        </Box>
      </Box>
      <List>
        {navLinks.map(({ label, path }) => (
          <ListItem key={label} disablePadding>
            <ListItemButton
              sx={{
                py: 1.5,
                '&:hover': { background: 'var(--accent-soft)' },
              }}
            >
              <ListItemText>
                <Link to={path} style={{ fontWeight: 600, fontSize: '0.92rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  {label}
                </Link>
              </ListItemText>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider sx={{ borderColor: 'var(--border)' }} />
      <List>
        <ListItem disablePadding>
          <Control />
        </ListItem>
      </List>
      <List sx={{ px: 2 }}>
        <ListItem sx={{ px: 0 }}>
          <div className="search__drawer" style={{ width: '100%' }}>
            <Form />
          </div>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Fragment>
      {['left'].map((anchor) => (
        <Fragment key={anchor}>
          {state.left ? (
            <MenuOpenIcon
              fontSize="medium"
              onClick={toggleDrawer(anchor, false)}
              sx={{ color: 'var(--text)', cursor: 'pointer' }}
            />
          ) : (
            <MenuIcon
              fontSize="medium"
              onClick={toggleDrawer(anchor, true)}
              sx={{ color: 'var(--text)', cursor: 'pointer' }}
            />
          )}
          <Drawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
            PaperProps={{
              sx: {
                background: 'var(--surface)',
                borderRight: '1px solid var(--border)',
              },
            }}
          >
            {list(anchor)}
          </Drawer>
        </Fragment>
      ))}
    </Fragment>
  );
};

export default DrawerNav;

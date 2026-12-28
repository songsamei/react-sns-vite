import { Drawer, List, ListItem, ListItemButton, ListItemText, Typography, ListItemIcon } from '@mui/material';
import { Home, Add, AccountCircle } from '@mui/icons-material';
import { Link, useLocation } from 'react-router';

function Menu() {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: { xs: 64, sm: 240 },
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: { xs: 64, sm: 240 },
          boxSizing: 'border-box',
        },
      }}
    >
      <Typography variant="h6" sx={{ p: 2, textAlign: { xs: 'center', sm: 'left' } }}>
        <Typography component="span" variant="inherit" sx={{ display: { xs: 'inline', sm: 'none' }, fontSize: 14 }}>SNS</Typography>
        <Typography component="span" variant="inherit" sx={{ display: { xs: 'none', sm: 'inline' } }}>SNS 메뉴</Typography>
      </Typography>

      <List component="nav" aria-label="SNS 메뉴">
        <ListItem disablePadding>
          <ListItemButton component={Link} to="/feed" selected={location.pathname === '/feed'} aria-label="피드">
            <ListItemIcon sx={{ minWidth: { xs: 0, sm: 56 } }}><Home /></ListItemIcon>
            <ListItemText primary="피드" sx={{ display: { xs: 'none', sm: 'block' } }} />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton component={Link} to="/register" selected={location.pathname === '/register'} aria-label="등록">
            <ListItemIcon sx={{ minWidth: { xs: 0, sm: 56 } }}><Add /></ListItemIcon>
            <ListItemText primary="등록" sx={{ display: { xs: 'none', sm: 'block' } }} />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton component={Link} to="/mypage" selected={location.pathname === '/mypage'} aria-label="마이페이지">
            <ListItemIcon sx={{ minWidth: { xs: 0, sm: 56 } }}><AccountCircle /></ListItemIcon>
            <ListItemText primary="마이페이지" sx={{ display: { xs: 'none', sm: 'block' } }} />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
}

export default Menu;

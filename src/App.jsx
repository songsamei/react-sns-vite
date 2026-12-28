import { Route, Routes, useLocation } from 'react-router';
import { Box, CssBaseline } from '@mui/material';
import Login from './components/Login';
import Join from './components/Join';
import Feed from './components/Feed';
import Register from './components/Register';
import MyPage from './components/MyPage';
import Menu from './components/Menu';

function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/' || location.pathname === '/join';

  return (
    <Box sx={{ display: 'flex', minHeight: '100dvh' }}>

      <CssBaseline />

      {!isAuthPage && <Menu />}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          bgcolor: location.pathname === '/feed' ? '#f6f7f9' : 'background.paper',
          p: { xs: 2, sm: 3 },
          display: isAuthPage ? 'flex' : 'block',
          alignItems: isAuthPage ? 'center' : undefined,
        }}
      >

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/join" element={<Join />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/register" element={<Register />} />
          <Route path="/mypage" element={<MyPage />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;

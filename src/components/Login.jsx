import { TextField, Button, Container, Typography, Stack, Link } from '@mui/material';
import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router';

function Login() {
    const [userId, setUserId] = useState();
    const [pwd, setPwd] = useState();
    const navigate = useNavigate();
    const serverUrl = import.meta.env.VITE_SERVER_URL;

  return (
    <Container maxWidth="xs">
      <Stack spacing={2.5}>
        <Typography variant="h4" textAlign="center">
          로그인
        </Typography>

        <TextField value={userId} onChange={e => setUserId(e.target.value)} label="아이디" autoComplete="아이디" fullWidth />
        <TextField value={pwd} onChange={e => setPwd(e.target.value)} label="비밀번호" type="password" autoComplete="비밀번호" fullWidth />

        <Button variant="contained" fullWidth onClick={() => {
          fetch(`${serverUrl}/user/login`, {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({ userId, pwd})
          })
            .then(res => res.json())
            .then(data => {
              alert(data.message);
              if (data.success) {
                localStorage.setItem("token", data.token)
                navigate("/feed");
              }
            })
        }}>
          로그인
        </Button>

        <Typography variant="body2" textAlign="center">
          아직 회원이 아니신가요?{' '}
          <Link component={RouterLink} to="/join">
            회원가입
          </Link>
        </Typography>
      </Stack>
    </Container>
  );
}

export default Login;

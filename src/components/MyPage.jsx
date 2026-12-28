import { Container, Typography, Box, Avatar, Grid, Paper, Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { jwtDecode } from 'jwt-decode';

function MyPage() {
  const token = localStorage.getItem("token");
  const dToken = jwtDecode(token);
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const [info, setInfo] = useState({});
  const navigate = useNavigate();

   function getUser() {
        fetch(`${serverUrl}/user/${dToken.userId}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.success) {
                  console.log(data);
                  setInfo(data.info);
                }
            })
    }
    useEffect(() => {
        getUser();
    }, []);

  return (
    <Container maxWidth="md" disableGutters>
      <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3 }}>

        <Stack spacing={1} alignItems="center" sx={{ mb: 3 }}>
          <Avatar
            alt="프로필 이미지"
            src="/images/breakfast.jpg"
            sx={{ width: 100, height: 100, mb: 1 }}
          />
          <Typography variant="h5">{info.NAME}</Typography>
          <Typography variant="body2" color="text.secondary">{info.USERID}</Typography>
        </Stack>

        <Grid container spacing={2} textAlign="center">
          <Grid size={4}>
            <Typography variant="body1" fontWeight="medium">팔로워</Typography>
            <Typography variant="body1">{info.FOLLOWER}</Typography>
          </Grid>
          <Grid size={4}>
            <Typography variant="body1" fontWeight="medium">팔로잉</Typography>
            <Typography variant="body1">{info.FOLLOWING}</Typography>
          </Grid>
          <Grid size={4}>
            <Typography variant="body1" fontWeight="medium">게시물</Typography>
            <Typography variant="body1">{info.CNT}</Typography>
          </Grid>
        </Grid>

        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>내 소개</Typography>
          <Typography variant="body1">
            안녕하세요! SNS를 통해 친구들과 소통하고 있습니다. 사진과 일상을 공유하는 것을 좋아해요.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}

export default MyPage;

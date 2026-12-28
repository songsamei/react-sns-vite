import { useEffect, useState } from 'react';
import {
  Typography, Container, Box, Card, CardActionArea, CardMedia, CardContent,
  Dialog, DialogTitle, DialogContent, IconButton, DialogActions, Button,
  TextField, List, ListItem, ListItemText, ListItemAvatar, Avatar, Stack,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { jwtDecode } from 'jwt-decode';


const mockFeeds = [
  { id: 1, title: '여유로운 아침', description: '기분 좋은 아침 식사로 하루를 시작했어요.', image: '/images/breakfast.jpg' },
  { id: 2, title: '여행의 순간', description: '노을이 아름다웠던 여행지의 풍경입니다.', image: '/images/city.jpg' },
  { id: 3, title: '오늘의 점심', description: '맛있는 버거를 먹으러 다녀왔어요.', image: '/images/burger.jpg' },
  { id: 4, title: '기록하는 일상', description: '카메라로 소중한 순간을 남겨 보았습니다.', image: '/images/camera.jpg' },
  { id: 5, title: '커피 한 잔의 여유', description: '조용한 오후, 커피를 마시며 쉬어 갑니다.', image: '/images/coffee.jpg' },
  { id: 6, title: '주말 나들이', description: '가볍게 외출하기 좋은 날이에요.', image: '/images/hats.jpg' },
  { id: 7, title: '달콤한 하루', description: '일상에서 발견한 작은 행복입니다.', image: '/images/honey.jpg' },
  { id: 8, title: '운동하는 주말', description: '친구들과 농구를 하며 즐거운 시간을 보냈어요.', image: '/images/basketball.jpg' },
  { id: 9, title: '초록빛 휴식', description: '싱그러운 초록을 바라보며 산책했습니다.', image: '/images/fern.jpg' },
  { id: 10, title: '자연 속 발견', description: '산책길에서 마주친 작은 풍경이에요.', image: '/images/mushrooms.jpg' },
  { id: 11, title: '신선한 식탁', description: '오늘은 신선한 재료로 요리를 준비했어요.', image: '/images/tomato.jpg' },
  { id: 12, title: '자전거 산책', description: '오랜만에 자전거를 타고 동네를 둘러봤어요.', image: '/images/bike.jpg' },
];

const mockComments = [
  { id: 'user1', text: '멋진 사진이에요!' },
  { id: 'user2', text: '이 장소에 가보고 싶네요!' },
  { id: 'user3', text: '아름다운 풍경이네요!' },
];

function Feed() {
  const token = localStorage.getItem("token");
  const dToken = jwtDecode(token);
  const [selectedFeed, setSelectedFeed] = useState(null);
  const [list, setList] = useState([]);
  const serverUrl = import.meta.env.VITE_SERVER_URL;

  function getFeedList(){
    fetch(`${serverUrl}/feed/${dToken.userId}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.success) {
                  console.log(data);
                  setList(data.list); // 서버로부터가져온리스트
                }
            })
  }
  useEffect(()=>{
    getFeedList();
  }, [])

  function handleClose() {
    setSelectedFeed(null);
  }

  return (
    <Container maxWidth="xl" disableGutters>
      <Stack spacing={0.5} sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" fontWeight={700}>
          피드
        </Typography>
        <Typography variant="body2" color="text.secondary">
          게시물 {list.length}개
        </Typography>
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))',
          gap: { xs: 2, sm: 2.5 },
        }}
      >
        {list.map((feed) => (
          <Card
            key={feed.id}
            variant="outlined"
            sx={{
              borderRadius: 3,
              borderColor: 'divider',
              minWidth: 0,
              transition: 'box-shadow 0.2s, transform 0.2s',
              '&:hover': {
                boxShadow: '0 8px 24px rgba(15, 23, 42, 0.10)',
                transform: 'translateY(-3px)',
              },
            }}
          >
            <CardActionArea
              onClick={() => setSelectedFeed(feed)}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
                justifyContent: 'flex-start',
              }}
            >
              <Box sx={{ overflow: 'hidden', bgcolor: 'grey.100' }}>
                <CardMedia
                  component="img"
                  image={feed.IMGPATH}
                  alt={feed.TITLE}
                  loading="lazy"
                  decoding="async"
                  sx={{
                    width: '100%',
                    aspectRatio: '4 / 3',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.3s',
                    '.MuiCardActionArea-root:hover &': { transform: 'scale(1.04)' },
                  }}
                />
              </Box>

              <CardContent sx={{ p: 2, minWidth: 0 }}>
                <Typography variant="subtitle1" fontWeight={700} noWrap>
                  {feed.TITLE}
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap sx={{ mt: 0.5 }}>
                  {feed.CONTENT}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>

      <Dialog
        open={selectedFeed !== null}
        onClose={handleClose}
        fullWidth
        maxWidth="lg"
        slotProps={{ paper: { sx: { borderRadius: 3 } } }}
      >
        <DialogTitle sx={{ pr: 6, fontWeight: 700 }}>
          {selectedFeed?.TITLE}
          <IconButton
            onClick={handleClose}
            aria-label="닫기"
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              {selectedFeed?.IMGPATH && (
                <Box
                  component="img"
                  src={selectedFeed.IMGPATH}
                  alt={selectedFeed.TITLE}
                  sx={{
                    display: 'block',
                    width: '100%',
                    maxHeight: '65vh',
                    objectFit: 'contain',
                    bgcolor: 'grey.100',
                    borderRadius: 2,
                  }}
                />
              )}
              <Typography variant="body1" sx={{ mt: 2 }}>
                {selectedFeed?.CONTENT}
              </Typography>
            </Box>

            <Box sx={{ width: { xs: '100%', md: 300 }, flexShrink: 0 }}>
              <Typography variant="h6" fontWeight={700}>댓글</Typography>
              <List>
                {mockComments.map((comment) => (
                  <ListItem key={comment.id} disableGutters>
                    <ListItemAvatar>
                      <Avatar>{comment.id.charAt(0).toUpperCase()}</Avatar>
                    </ListItemAvatar>
                    <ListItemText primary={comment.text} secondary={comment.id} />
                  </ListItem>
                ))}
              </List>

              <TextField label="댓글을 입력하세요" fullWidth />
              <Button variant="contained" sx={{ mt: 1 }}>
                댓글 추가
              </Button>
            </Box>
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>닫기</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default Feed;

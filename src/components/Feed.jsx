import { useEffect, useState } from 'react';
import {
  Typography, Container, Box, Card, CardActionArea, CardMedia, CardContent,
  Dialog, DialogTitle, DialogContent, IconButton, DialogActions, Button,
  TextField, List, ListItem, ListItemText, ListItemAvatar, Avatar, Stack,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { jwtDecode } from 'jwt-decode';

// const mockComments = [
//   { id: 'user1', text: '멋진 사진이에요!' },
//   { id: 'user2', text: '이 장소에 가보고 싶네요!' },
//   { id: 'user3', text: '아름다운 풍경이네요!' },
// ];

function Feed() {
  const token = localStorage.getItem("token");
  const dToken = jwtDecode(token);
  const [selectedFeed, setSelectedFeed] = useState(null);
  const [list, setList] = useState([]);
  const [commentList, setCommentList] = useState([]);
  const serverUrl = import.meta.env.VITE_SERVER_URL;

  const [comment, setComment] = useState();




  function getFeedList() {
    fetch(`${serverUrl}/feed/${dToken.userId}`)
      .then(res => res.json())
      .then(data => {
        // console.log(data);
        if (data.success) {
          console.log(data);
          setList(data.list); // 서버로부터가져온리스트
        }
      })
  }
  function getCommentList(feedId) {
    fetch(`${serverUrl}/feed/comment/${feedId}`)
      .then(res => res.json())
      .then(data => {
        setCommentList(data.commentList);

      })
  }

  useEffect(() => {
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
              onClick={() => {
                getCommentList(feed.ID);                
                setSelectedFeed(feed);
              }}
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
                  image={serverUrl + feed.IMGPATH}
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
                  src={serverUrl + selectedFeed.IMGPATH}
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
                {commentList.map((comment) => (
                  <ListItem key={comment.COMMENTID} disableGutters>
                    <ListItemAvatar>
                      <Avatar>{comment.USERID.charAt(0).toUpperCase()}</Avatar>
                    </ListItemAvatar>
                    <ListItemText primary={comment.CONTENT} secondary={comment.USERID + "♡ ♥"} />
                  </ListItem>
                ))}
              </List>

              <TextField value={comment} onChange={e => setComment(e.target.value)} label="댓글을 입력하세요" fullWidth />
              <Button variant="contained" sx={{ mt: 1 }} onClick={() => {

                let param = {
                  content: comment,
                  userId: dToken.userId,
                  feedId: selectedFeed.ID
                }
                console.log(param.content);
                fetch(`${serverUrl}/feed/comment`, {
                  method: "POST",
                  headers: { "Content-type": "application/json" },
                  body: JSON.stringify(param)
                })
                  .then(res => res.json())
                  .then(data => {
                    alert(data.message);
                    if (data.success) {
                      setComment("");
                      getCommentList(selectedFeed.ID);
                    }
                  })
              }}>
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

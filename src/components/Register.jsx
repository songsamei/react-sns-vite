import {
  TextField, Button, Container, Typography, Stack, InputLabel,
  FormControl, Select, MenuItem, Box,
} from '@mui/material';
import { PhotoCamera } from '@mui/icons-material';
import { jwtDecode } from 'jwt-decode';
import { useState } from 'react';
import { useNavigate } from 'react-router';

function Register() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const dToken = jwtDecode(token);
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const [files, setFile] = useState();
  const [title, setTitle] = useState();
  const [content, setContent] = useState();

  return (
    <Container maxWidth="sm" disableGutters>
      <Stack spacing={2.5}>
        <Typography variant="h4" textAlign="center">
          등록
        </Typography>

        <FormControl fullWidth>
          <InputLabel id="category-label">카테고리</InputLabel>
          <Select labelId="category-label" id="category" defaultValue="" label="카테고리">
            <MenuItem value={1}>일상</MenuItem>
            <MenuItem value={2}>여행</MenuItem>
            <MenuItem value={3}>음식</MenuItem>
          </Select>
        </FormControl>

        <TextField value={title} onChange={e => setTitle(e.target.value)} label="제목" fullWidth />
        <TextField value={content} onChange={e => setContent(e.target.value)} label="내용" fullWidth multiline rows={4} />

        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
          <PhotoCamera color="primary" />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography component="label" htmlFor="file-upload" variant="body2" sx={{ display: 'block', mb: 1 }}>
              첨부할 파일 선택
            </Typography>
            <Box
              onChange={(e) => {
                const files = e.target.files;
                setFile(files);
              }}
              component="input"
              id="file-upload"
              type="file"
              accept="image/*"
              sx={{
                width: '100%',
                font: 'inherit',
                color: 'text.secondary',
                '&::file-selector-button': {
                  font: 'inherit',
                  border: '1px solid',
                  borderColor: 'primary.main',
                  borderRadius: 1,
                  color: 'primary.main',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  p: 1,
                  mr: 1,
                },
              }}
            />
          </Box>
        </Stack>

        <Button variant="contained" fullWidth>
          등록하기
        </Button>
      </Stack>
    </Container>
  );
}

export default Register;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, TextField, Stack } from "@mui/material";

// 파일 선택 버튼 컴포넌트
function UploadButton(props) {
    const imgSelect = (event) => {
        const files = event.target.files;
        props.setFile(files);
    };

    return (
        <div>
            <label>
                <input
                    multiple
                    accept="image/*"
                    type="file"
                    style={{ display: "none" }}
                    onChange={imgSelect}
                />
                <Button variant="contained" component="span">
                    파일 선택
                </Button>
            </label>
        </div>
    );
}

// 피드 등록 컴포넌트
function FeedAdd() {
    const navigate = useNavigate();

    const [content, setContent] = useState("");
    const [files, setFile] = useState();
    const [loading, setLoading] = useState(false);

    // 피드 등록 함수
    function fnAdd() {
        if (!content.trim()) {
            alert("내용을 입력해주세요.");
            return;
        }

        const formData = new FormData();

        // 1. 게시글 내용 추가
        formData.append("content", content);
        formData.append("userId", "user01");
        formData.append("title", "테스트");

        // 2. 선택한 파일이 있다면 추가
        if (files) {
            for (let i = 0; i < files.length; i++) {
                formData.append("file", files[i]);
            }
        }

        setLoading(true);

        // 3. 게시글 내용과 파일을 함께 전송
        fetch("http://localhost:3000/feed", {
            method: "POST",
            body: formData
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert(data.message);
                navigate("/feed");
            } else {
                alert(data.message || "등록에 실패했습니다.");
            }
        })
        .catch(err => {
            console.error(err);
            alert("에러가 발생했습니다.");
        })
        .finally(() => {
            setLoading(false);
        });
    };

    return (
        <Stack spacing={2} sx={{ width: 500, mx: "auto", mt: 5 }}>
            <h2>피드 등록</h2>

            <TextField
                label="내용"
                multiline
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <UploadButton setFile={setFile} />

            {/* 선택한 파일 목록 출력 */}
            {files && Array.from(files).map((file, index) => (
                <div key={index}>
                    {file.name}
                </div>
            ))}

            <Button
                variant="contained"
                onClick={fnAdd}
                disabled={loading}
            >
                {loading ? "등록 중..." : "등록"}
            </Button>
        </Stack>
    );
}

export default FeedAdd;
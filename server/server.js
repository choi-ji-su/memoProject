// server.js
const express = require('express');
const cors = require('cors');   // cors 모듈 불러오기
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());    // 모든 요청에 대해 CORS 허용
app.use(express.json());   // JSON 형식의 요청 본문 파싱

// 테스트를 위한 라우트
app.get('/api/test', (req, res) => {
    res.json({ message: '백엔드와 성공적으로 연결되었습니다!'});
});

// MongoDB 연결
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB 연결 성공'))
    .catch(err => console.error('MongDB 연결 실패:', err));

// 기본 라우트
app.get('/', (req, res) => {
    res.send('API 서버가 정상적으로 동작 중입니다!');
})

// 서버 실행
app.listen(PORT, () => {
    console.log(`서버가 http://localhost:${PORT}에서 실행 중입니다.`);
})
import React, { useState, useRef } from "react";

const SpeechToText = () => {

    const [ isRecording, setIsRecording ] = useState(false);
    const [ text, setText ] = useState("");
    const [ audioUrl, setAudioUrl ] = useState("");
    const [ fullTranscript, setFullTranscript ] = useState("");
    const recognitionRef = useRef(null);
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);

    const startRecognition = async () => {
        // 1. 마이크 권한
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

            // 2. MediaRecorder 설정(녹음 파일용)
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    audioChunksRef.current.push(e.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(audioChunksRef.current, { type : "audio/webm" });
                const url = URL.createObjectURL(blob);
                setAudioUrl(url);
            };

            mediaRecorder.start();

            // 3. Web Speech API 설정(실시간 텍스트)
            const SpeechRecognition = 
                window.SpeechRecognition || window.webkitSpeechRecognition;

            if(!SpeechRecognition) {
                alert("이 브라우저는 음성 인식을 지원하지 않습니다.");
                return;
            }

            const recognition = new SpeechRecognition();
            recognition.lang = "ko-KR"  // 한국어
            recognition.interimResults = true;  // 말하는 중간에도 결과 반영
            recognition.continuous = true;  // 계속 인식

            // 시작할때 누적 텍스트 초기화
            setFullTranscript("");
            setText("");

            recognition.onresult = (event) => {
                let transcript = "";
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    transcript += event.results[i][0].transcript;
                }
                setText(transcript);    // 화면에 실시간 표시

                // 중간 결과 누적
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    if (event.results[i].isFinal) {
                        setFullTranscript(prev => prev + event.results[i][0].transcript + " ");
                    }
                }
            };

            recognition.onerror = (event) => {
                console.error("음성 인식 오류 : ", event.error);
            };

            recognition.start();
            recognitionRef.current = recognition;
            setIsRecording(true);
        } catch (err) {
            console.error("녹음/인식 실패 : ", err);
        }
    };

    const stopRecognition = () => {

        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
        }

        if (recognitionRef.current) {
            recognitionRef.current.stop();
            setIsRecording(false);
        }
    };

    return (
        <div>
            <h3>실시간 음성 → 텍스트 변환</h3>
            <button onClick={startRecognition} disabled={isRecording}>시작</button>
            <button onClick={stopRecognition} disabled={!isRecording}>종료</button>
            <div>
                <p>
                    <strong>실시간 텍스트 : </strong>
                    {text || "없음"}
                </p>
                <p>
                    <strong>누적 텍스트 : </strong>
                    {fullTranscript || "없음"}
                </p>
                {
                    audioUrl && (
                        <div>
                            <strong>녹음 재생: </strong>
                            <audio src={audioUrl} controls />
                        </div>
                    )
                }
            </div>
        </div>
    )
        

};

export default SpeechToText;
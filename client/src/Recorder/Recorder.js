import { useState, useRef } from "react";

function Recorder() {

    const [isRecording, setIsRecording] = useState(false);
    const [audioUrl, setAudioUrl] = useState(null);
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);

    // 녹음 시작
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                if(event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
                const url = URL.createObjectURL(audioBlob);
                setAudioUrl(url);
            };

            mediaRecorder.start();
            setIsRecording(true);
        } catch (err) {
            console.error("녹음 시작 실패 : ", err);
        }
    };

    // 녹음 정지
    const stopRecording = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    return (
        <div>
           {!isRecording ? (
            <button
                onClick={startRecording}
            >
                녹음 시작
            </button>
           ) : (
            <button
                onClick={stopRecording}
            >
                녹음 정지
            </button>
           )} 
           {audioUrl && (
            <div>
                <h2>녹음 결과</h2>
                <audio src={audioUrl} controls />
            </div>
           )}
        </div>
    )

}

export default Recorder;
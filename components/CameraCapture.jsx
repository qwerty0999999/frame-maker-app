// components/CameraCapture.jsx
"use client"; 

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { cameraStyles } from '../utils/styles'; 

// Tambahkan prop shouldCapture, setCountdown, dan hilangkan tombol manual
const CameraCapture = ({ onPhotoTaken, shouldCapture, setCountdown }) => { 
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [isReady, setIsReady] = useState(false);
  
  // Gunakan useCallback untuk memastikan handleCapture stabil
  const handleCapture = useCallback(() => {
    const video = videoRef.current;
    
    if (!video || !canvasRef.current || !isReady || video.videoWidth === 0) {
        console.error("CAPTURE ERROR [Capture]: Video stream belum siap.");
        return; 
    }

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Menerapkan transformasi cermin pada Canvas
    context.translate(canvas.width, 0);
    context.scale(-1, 1);
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    context.setTransform(1, 0, 0, 1, 0, 0); 

    const imageDataURL = canvas.toDataURL('image/png');
    console.log("SUCCESS [Capture]: Foto berhasil ditangkap.");
    
    onPhotoTaken(imageDataURL); // Mengirim data ke komponen induk (PhotoboxClient)
  }, [onPhotoTaken, isReady]);


  // Efek untuk menjalankan CAPTURE secara OTOMATIS
  useEffect(() => {
      if (shouldCapture) {
          console.log("LOG [Capture]: Menerima sinyal 'shouldCapture', menjepret otomatis.");
          handleCapture();
      }
  }, [shouldCapture, handleCapture]); // Berjalan saat sinyal shouldCapture berubah menjadi true

  
  // Logika akses kamera (sama seperti sebelumnya)
  useEffect(() => {
    if (!stream && typeof window !== 'undefined' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        // ... (Logika mendapatkan stream) ...
      navigator.mediaDevices.getUserMedia({ video: true })
        .then((s) => {
          setStream(s);
          if (videoRef.current) {
            videoRef.current.srcObject = s;
            videoRef.current.onloadedmetadata = () => {
                setIsReady(true);
            };
          }
        })
        .catch((err) => {
          setIsReady(true); 
          console.error("ERROR [Capture]: Gagal mengakses kamera:", err); 
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]); 

  return (
    <div style={cameraStyles.container}>
      {/* Tampilan Live Feed */}
      {stream && (
        <div style={cameraStyles.videoContainer}>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              style={cameraStyles.videoFeed} 
            />
        </div>
      )}

      {/* Pesan status / error */}
      {!stream && (
        <p style={{ color: isReady ? 'red' : 'black', marginTop: '15px' }}>
            {isReady ? 'Kamera tidak tersedia atau akses ditolak.' : 'Memuat kamera atau menunggu izin...'}
        </p>
      )}
      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
};

export default CameraCapture;
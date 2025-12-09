// components/PhotoboxClient.jsx
"use client";

import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import CameraCapture from './CameraCapture'; 
import { styles } from '../utils/styles'; 
// Asumsi Anda telah membuat file utils/layouts.js
import { LAYOUT_OPTIONS, COLLAGE_SIZE } from '../utils/layouts'; 

export default function PhotoboxClient() {
  // --- DEKLARASI STATE ---
  const [capturedPhotos, setCapturedPhotos] = useState([]);
  const [isCollageReady, setIsCollageReady] = useState(false);
  const [countdown, setCountdown] = useState(0); 
  const [isCapturing, setIsCapturing] = useState(false);
  const finalCanvasRef = useRef(null);
  
  // State untuk layout yang dipilih (Default ke 4-Square)
  const [selectedLayout, setSelectedLayout] = useState(LAYOUT_OPTIONS.L_4_SQUARE); 
  // ----------------------------------------------------


  // Fungsi yang dipanggil CameraCapture saat pengambilan gambar selesai
  const handlePhotoTaken = useCallback((newPhotoDataURL) => {
    console.log(`LOG [Client]: Menerima foto #${capturedPhotos.length + 1}.`);
    
    setCapturedPhotos((prevPhotos) => {
        const updatedPhotos = [...prevPhotos, newPhotoDataURL];
        const MAX_PHOTOS = selectedLayout.maxPhotos;
        
        // Cek apakah semua foto sudah lengkap
        if (updatedPhotos.length === MAX_PHOTOS) {
            setIsCollageReady(true); // Mulai proses rendering kolase
            setIsCapturing(false); // Selesai proses capturing
        } else {
            // Mulai countdown lagi untuk foto berikutnya
            setCountdown(3); // Kembali ke countdown 3 detik
        }
        return updatedPhotos;
    });

  }, [capturedPhotos.length, selectedLayout.maxPhotos]); 

  // Logika Countdown
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      
      return () => clearTimeout(timer);
    } 
  }, [countdown, isCapturing, capturedPhotos.length]);

  // Logika Rendering Kolase
  useEffect(() => {
    if (isCollageReady) {
        const canvas = finalCanvasRef.current;
        const ctx = canvas.getContext('2d');
        
        canvas.width = COLLAGE_SIZE;
        canvas.height = COLLAGE_SIZE;
        
        let loadedCount = 0;
        const layout = selectedLayout;

        const drawFinalTemplate = () => {
            const templateImg = new Image();
            templateImg.onload = () => {
                ctx.drawImage(templateImg, 0, 0, COLLAGE_SIZE, COLLAGE_SIZE);
                console.log("LOG: Template kolase berhasil digambar.");
            };
            templateImg.onerror = () => {
                console.error(`ERROR: Gagal memuat template dari URL: ${layout.template}`);
            }
            // Menggunakan layout.template yang sekarang harus berupa .svg
            templateImg.src = layout.template; 
        }

        capturedPhotos.forEach((dataUrl, index) => {
            if (layout.map[index]) {
                const img = new Image();
                img.crossOrigin = "anonymous";
                img.onload = () => {
                    const { x, y, w, h } = layout.map[index];
                    ctx.drawImage(img, x, y, w, h);
                    
                    loadedCount++;
                    if (loadedCount === layout.maxPhotos) {
                         drawFinalTemplate();
                    }
                };
                img.src = dataUrl;
            }
        });
    }
  }, [isCollageReady, capturedPhotos, selectedLayout]); 

  // Fungsi untuk memulai proses capture awal
  const startCaptureSequence = () => {
      setCapturedPhotos([]); // Reset
      setIsCollageReady(false); // Reset
      setIsCapturing(true); // Mulai sequence
      setCountdown(3); // Mulai hitungan mundur
  }

  // Fungsi untuk mengunduh hasil
  const handleDownload = () => {
    if (finalCanvasRef.current) {
        const canvas = finalCanvasRef.current;
        const link = document.createElement('a');
        link.download = `kolase_${selectedLayout.name.replace(/\s/g, '_')}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }
  };
  
  // Membungkus prop untuk CameraCapture untuk menstabilkan re-render
  const cameraProps = useMemo(() => ({
      onPhotoTaken: handlePhotoTaken,
      // Sinyal capture berjalan jika countdown=0, proses aktif, dan foto belum penuh
      shouldCapture: (countdown === 0 && isCapturing && capturedPhotos.length < selectedLayout.maxPhotos), 
      setCountdown: setCountdown,
  }), [handlePhotoTaken, countdown, isCapturing, capturedPhotos.length, selectedLayout.maxPhotos]); 

  // Teks yang ditampilkan di atas kamera
  const getCameraStatusText = () => {
      if (!isCapturing && capturedPhotos.length === 0) return `Pilih layout dan tekan Mulai.`;
      if (countdown > 0) return `Foto #${capturedPhotos.length + 1}: Siap dalam ${countdown}...`;
      if (capturedPhotos.length < selectedLayout.maxPhotos) return `Foto #${capturedPhotos.length + 1}: JEPPRET!`;
      return "Memproses Kolase...";
  }


  return (
    <div style={styles.container}>
      <h1 style={styles.header}>📸 FRAME MAKER PHOTOBOX (KOLASE)</h1>

      <div style={styles.contentBox}>
        {isCollageReady ? (
          // --- TAMPILAN HASIL AKHIR ---
          <div style={styles.resultArea}>
            <p>Kolase Anda sudah siap! ✨</p>
            <canvas 
              ref={finalCanvasRef} 
              style={styles.canvasResult} 
            />
            <div style={{ marginTop: '15px' }}>
                <button onClick={handleDownload} style={styles.downloadButton}>
                    📥 Unduh Kolase PNG
                </button>
                <button onClick={startCaptureSequence} style={styles.retakeButton}>
                    Buat Kolase Baru
                </button>
            </div>
          </div>
        ) : (
          // --- TAMPILAN PEMILIHAN LAYOUT / KAMERA ---
          <div style={styles.cameraArea}>
            <p style={styles.statusText}>{getCameraStatusText()}</p>

            {isCapturing ? (
                // Tampilkan kamera saat proses capture berjalan
                <CameraCapture {...cameraProps} />
            ) : (
                // Tampilan Pemilihan Layout sebelum mulai
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <h2>Pilih Gaya Kolase</h2>
                    <select 
                        onChange={(e) => setSelectedLayout(LAYOUT_OPTIONS[e.target.value])}
                        value={Object.keys(LAYOUT_OPTIONS).find(key => LAYOUT_OPTIONS[key] === selectedLayout)}
                        style={styles.selectInput}
                    >
                        {Object.entries(LAYOUT_OPTIONS).map(([key, layout]) => (
                            <option key={key} value={key}>{layout.name} ({layout.maxPhotos} foto)</option>
                        ))}
                    </select>
                    
                    <button onClick={startCaptureSequence} style={styles.startButton}>
                        Mulai Kolase ({selectedLayout.maxPhotos} Foto)
                    </button>
                </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
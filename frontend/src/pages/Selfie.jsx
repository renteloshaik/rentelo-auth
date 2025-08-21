import { useEffect, useRef, useState } from 'react'
import { useNavigate } from "react-router-dom";
import Card from '../components/Card'

export default function Selfie(){
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [hasFaceApi, setHasFaceApi] = useState(false);
  const [faceOk, setFaceOk] = useState(false);
  const [captured, setCaptured] = useState(false);
  const navigate = useNavigate();

  useEffect(()=>{
    async function init(){
      try{
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'user', width: {ideal: 640}, height: {ideal: 640} } 
        });
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      } catch(e){ 
        alert('Camera access needed for selfie.'); 
      }
      setHasFaceApi('FaceDetector' in window);
    }
    init();
    return ()=>{ 
      const s = videoRef.current?.srcObject; 
      if (s) s.getTracks().forEach(t=>t.stop()); 
    };
  },[]);

  // draw overlay
  useEffect(()=>{
    let id;
    const ctx = canvasRef.current?.getContext('2d');
    function draw(){
      const v = videoRef.current; const c = canvasRef.current; if (!v || !c) return;
      c.width = v.videoWidth; c.height = v.videoHeight;
      ctx.clearRect(0,0,c.width,c.height);
      ctx.drawImage(v,0,0,c.width,c.height);

      const radius = Math.min(c.width, c.height) * 0.38;
      const cx = c.width/2, cy = c.height/2;

      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath(); ctx.rect(0,0,c.width,c.height); ctx.arc(cx,cy,radius,0,Math.PI*2,true); ctx.fill('evenodd');
      ctx.restore();

      ctx.lineWidth = 8;
      ctx.strokeStyle = faceOk ? '#16a34a' : '#dc2626';
      ctx.beginPath(); ctx.arc(cx,cy,radius,0,Math.PI*2); ctx.stroke();
      id = requestAnimationFrame(draw);
    }
    id = requestAnimationFrame(draw);
    return ()=> cancelAnimationFrame(id);
  },[faceOk]);

  // realtime face detection
  useEffect(()=>{
    if (!('FaceDetector' in window)) return;
    const detector = new window.FaceDetector({ fastMode: true, maxDetectedFaces: 1 });
    let running = true;
    async function loop(){
      if (!running) return;
      const v = videoRef.current; if (!v || v.readyState < 2) { requestAnimationFrame(loop); return; }
      try{
        const faces = await detector.detect(v);
        if (faces && faces[0]){
          const { width, height, x, y } = faces[0].boundingBox;
          const cx = x + width/2; const cy = y + height/2;
          const vw = v.videoWidth; const vh = v.videoHeight;
          const centerOk = Math.abs(cx - vw/2) < vw*0.12 && Math.abs(cy - vh/2) < vh*0.12;
          const sizeOk = Math.min(width, height) > Math.min(vw, vh)*0.35;
          setFaceOk(centerOk && sizeOk);
        } else {
          setFaceOk(false);
        }
      } catch(e){ /* ignore errors */ }
      requestAnimationFrame(loop);
    }
    loop();
    return ()=>{ running=false };
  },[]);

  function capture(){
    const c = document.createElement('canvas');
    const v = videoRef.current; if (!v) return;
    const size = Math.min(v.videoWidth, v.videoHeight) * 0.76;
    c.width = size; c.height = size;
    const ctx = c.getContext('2d');
    const sx = (v.videoWidth - size)/2; const sy = (v.videoHeight - size)/2;
    ctx.beginPath(); ctx.arc(size/2, size/2, size/2, 0, Math.PI*2); ctx.clip();
    ctx.drawImage(v, sx, sy, size, size, 0, 0, size, size);
    const dataUrl = c.toDataURL('image/jpeg', 0.95);

    // save locally
    localStorage.setItem('renteloSelfie', dataUrl);

    // stop camera
    const s = videoRef.current?.srcObject;
    if (s) s.getTracks().forEach(t=>t.stop());

    // auto download
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'selfie.jpg';
    link.click();

    // mark captured
    setCaptured(true);

    // after 2 sec, navigate
    setTimeout(()=> navigate('/aadhaar-otp'), 3000);
  }

  return (
    <div className="flex justify-center items-center min-h-screen p-4">
      <Card title="Live Selfie Capture (Rentelo)" className="max-w-md w-full">
        <div className="space-y-4 text-center">
          {/* hidden video (only used as input for canvas) */}
          <video ref={videoRef} className="hidden" playsInline muted></video>

          {/* main selfie canvas with fixed responsive size */}
          <canvas 
            ref={canvasRef} 
            className="mx-auto w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] rounded-2xl"
          ></canvas>

          <p className="text-sm text-gray-600">
            Align your face inside the circle. Border turns green when centered and large enough. 
            Then click Capture to continue.
          </p>
          {!hasFaceApi && (
            <p className="text-xs text-amber-700">
              Note: Your browser may not support FaceDetector API. You can still capture manually.
            </p>
          )}
          <button 
            onClick={capture} 
            disabled={captured || (!faceOk && hasFaceApi)} 
            className={`btn btn-primary ${(captured || (!faceOk && hasFaceApi)) ? 'opacity-50 cursor-not-allowed' : ''}`}>
            {captured ? "Captured" : "Capture Selfie"}
          </button>
          {captured && (
            <p className="text-green-600 font-medium"> Face successfully captured! Redirecting...</p>
          )}
        </div>
      </Card>
    </div>
  )
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import { videoFrameToBase64 } from '@/lib/utils';

interface CameraViewProps {
  onCapture: (imageData: string) => void;
  isProcessing: boolean;
  detectedName?: string | null;
  showCaptureButton?: boolean;
}

export default function CameraView({
  onCapture,
  isProcessing,
  detectedName,
  showCaptureButton = true,
}: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          facingMode: 'user',
        },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
        setIsCameraActive(true);
        setError(null);
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      setError('Unable to access camera. Please grant camera permissions and refresh the page.');
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setIsCameraActive(false);
  };

  const captureFrame = () => {
    if (videoRef.current && isCameraActive) {
      // Start countdown
      setCountdown(3);
      let count = 3;

      const interval = setInterval(() => {
        count--;
        setCountdown(count);

        if (count === 0) {
          clearInterval(interval);
          setTimeout(() => {
            setCountdown(null);
            try {
              const imageData = videoFrameToBase64(videoRef.current!);
              onCapture(imageData);
            } catch (err) {
              console.error('Error capturing frame:', err);
              setError('Failed to capture image');
            }
          }, 500);
        }
      }, 1000);
    }
  };

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Camera View */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="camera-container bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl overflow-hidden shadow-2xl border-4 border-primary-500"
      >
        {error ? (
          <div className="flex flex-col items-center justify-center min-h-[480px] bg-gradient-to-br from-red-900 to-gray-900 text-white p-8">
            <motion.svg
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="w-20 h-20 mb-4 text-red-400"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </motion.svg>
            <p className="text-center mb-6 text-lg">{error}</p>
            <Button onClick={startCamera} variant="primary" size="lg">
              🔄 Try Again
            </Button>
          </div>
        ) : (
          <div className="relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-auto"
            />

            {/* Countdown Overlay */}
            <AnimatePresence>
              {countdown !== null && countdown > 0 && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1.2, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", duration: 0.3 }}
                  className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60"
                >
                  <motion.div
                    key={countdown}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-white text-9xl font-bold"
                  >
                    {countdown}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Processing Overlay */}
            <AnimatePresence>
              {isProcessing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center backdrop-blur-sm"
                >
                  <div className="text-white text-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-20 h-20 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"
                    />
                    <p className="text-xl font-semibold">Analyzing your face...</p>
                    <p className="text-sm text-gray-300 mt-2">Please wait a moment</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Detected Name Overlay */}
            <AnimatePresence>
              {detectedName && (
                <motion.div
                  initial={{ opacity: 0, y: -30, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.8 }}
                  transition={{ type: "spring", duration: 0.5 }}
                  className="absolute top-6 left-1/2 transform -translate-x-1/2"
                >
                  <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-full shadow-2xl font-bold text-xl flex items-center gap-3">
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      ✓
                    </motion.span>
                    Hello, {detectedName}!
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Face Detection Guide Frame */}
            {isCameraActive && !isProcessing && !countdown && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 pointer-events-none"
              >
                {/* Center oval guide */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={{
                      scale: [1, 1.05, 1],
                      opacity: [0.7, 0.9, 0.7],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-80 h-96 border-4 border-primary-400 rounded-full relative"
                  >
                    {/* Corner guides */}
                    <div className="absolute -top-2 -left-2 w-12 h-12 border-t-4 border-l-4 border-white rounded-tl-full" />
                    <div className="absolute -top-2 -right-2 w-12 h-12 border-t-4 border-r-4 border-white rounded-tr-full" />
                    <div className="absolute -bottom-2 -left-2 w-12 h-12 border-b-4 border-l-4 border-white rounded-bl-full" />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 border-b-4 border-r-4 border-white rounded-br-full" />
                  </motion.div>

                  {/* Instruction text */}
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
                  >
                    <div className="bg-black bg-opacity-70 text-white px-6 py-3 rounded-full text-sm font-medium backdrop-blur-sm">
                      Position your face in the oval
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </motion.div>

      {/* Capture Button */}
      {showCaptureButton && isCameraActive && !error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex justify-center mt-8 gap-4"
        >
          <Button
            onClick={captureFrame}
            disabled={isProcessing || countdown !== null}
            isLoading={isProcessing}
            size="lg"
            className="px-12 py-4 text-lg shadow-xl hover:shadow-2xl"
          >
            📸 Capture & Recognize
          </Button>
        </motion.div>
      )}

      {/* Camera Status & Tips */}
      <div className="mt-6 space-y-4">
        {/* Status Badge */}
        <div className="flex items-center justify-center gap-3">
          <div
            className={`w-4 h-4 rounded-full ${
              isCameraActive ? 'bg-green-500' : 'bg-red-500'
            } animate-pulse shadow-lg`}
          />
          <span className="text-sm font-medium text-gray-700">
            {isCameraActive ? '✓ Camera Active' : '✕ Camera Inactive'}
          </span>
        </div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200"
        >
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            💡 Tips for Best Results
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-primary-600 font-bold">•</span>
              <span>Ensure good lighting on your face</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600 font-bold">•</span>
              <span>Face the camera directly and stay still</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600 font-bold">•</span>
              <span>Position your face within the oval guide</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-600 font-bold">•</span>
              <span>Remove glasses or accessories for better recognition</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

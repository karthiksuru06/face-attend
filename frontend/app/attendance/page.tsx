'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CameraView from '@/components/CameraView';
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import Toast from '@/components/Toast';
import { recognitionAPI, attendanceAPI, userAPI } from '@/lib/api';
import { isValidEmail } from '@/lib/utils';

export default function AttendancePage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [detectedName, setDetectedName] = useState<string | null>(null);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'info';
    visible: boolean;
  }>({ message: '', type: 'info', visible: false });

  // Registration form state
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type, visible: true });
  };

  const handleCapture = async (imageData: string) => {
    setIsProcessing(true);
    setDetectedName(null);
    setCapturedImage(imageData);

    try {
      // Recognize face
      const result = await recognitionAPI.recognize(imageData);

      if (result.recognized && result.name && result.user_id) {
        // Face recognized - mark attendance
        setDetectedName(result.name);

        try {
          await attendanceAPI.mark(result.user_id, result.name);
          showToast(`Welcome ${result.name}! Attendance marked successfully.`, 'success');
          setShowSuccessModal(true);

          // Clear detected name after 3 seconds
          setTimeout(() => {
            setDetectedName(null);
            setShowSuccessModal(false);
          }, 3000);
        } catch (error: any) {
          if (error.response?.status === 400) {
            showToast(error.response.data.detail, 'info');
          } else {
            showToast('Error marking attendance', 'error');
          }
        }
      } else {
        // Face not recognized - prompt registration
        showToast('Face not recognized. Please register.', 'info');
        setShowRegisterModal(true);
      }
    } catch (error) {
      console.error('Recognition error:', error);
      showToast('Error recognizing face. Please try again.', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRegister = async () => {
    if (!registerName.trim()) {
      showToast('Please enter your name', 'error');
      return;
    }

    if (registerEmail && !isValidEmail(registerEmail)) {
      showToast('Please enter a valid email', 'error');
      return;
    }

    if (!capturedImage) {
      showToast('Please capture an image first', 'error');
      return;
    }

    setIsRegistering(true);

    try {
      await userAPI.register(
        registerName.trim(),
        registerEmail.trim() || null,
        capturedImage
      );

      showToast(`Registration successful! Welcome, ${registerName}!`, 'success');
      setShowRegisterModal(false);
      setRegisterName('');
      setRegisterEmail('');
      setCapturedImage(null);
    } catch (error: any) {
      console.error('Registration error:', error);
      const errorMessage =
        error.response?.data?.detail || 'Error registering user. Please try again.';
      showToast(errorMessage, 'error');
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          📸 Mark Attendance
        </h1>
        <p className="text-gray-600">
          Position your face in the frame and click capture
        </p>
      </motion.div>

      {/* Camera View */}
      <div className="max-w-3xl mx-auto">
        <CameraView
          onCapture={handleCapture}
          isProcessing={isProcessing}
          detectedName={detectedName}
        />
      </div>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="max-w-2xl mx-auto mt-12"
      >
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">
            📋 Instructions
          </h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <span className="text-primary-600 font-bold">1.</span>
              <span>Position your face within the frame on the camera</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary-600 font-bold">2.</span>
              <span>Ensure good lighting and face the camera directly</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary-600 font-bold">3.</span>
              <span>Click "Capture & Recognize" to mark your attendance</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary-600 font-bold">4.</span>
              <span>If not recognized, you'll be prompted to register</span>
            </li>
          </ul>
        </div>
      </motion.div>

      {/* Registration Modal */}
      <Modal
        isOpen={showRegisterModal}
        onClose={() => !isRegistering && setShowRegisterModal(false)}
        title="🆕 Register New User"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            We don't recognize you yet. Please register to continue.
          </p>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              value={registerName}
              onChange={(e) => setRegisterName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              disabled={isRegistering}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email (optional)
            </label>
            <input
              type="email"
              value={registerEmail}
              onChange={(e) => setRegisterEmail(e.target.value)}
              placeholder="your.email@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              disabled={isRegistering}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleRegister}
              isLoading={isRegistering}
              disabled={isRegistering}
              className="flex-1"
            >
              Register
            </Button>
            <Button
              onClick={() => setShowRegisterModal(false)}
              variant="secondary"
              disabled={isRegistering}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <Modal
            isOpen={showSuccessModal}
            onClose={() => setShowSuccessModal(false)}
            size="sm"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="text-center py-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="text-8xl mb-4"
              >
                ✓
              </motion.div>
              <h2 className="text-2xl font-bold text-green-600 mb-2">
                Attendance Marked!
              </h2>
              <p className="text-gray-600">
                Welcome, {detectedName}! Have a great day.
              </p>
            </motion.div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Toast Notifications */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={() => setToast({ ...toast, visible: false })}
      />
    </div>
  );
}

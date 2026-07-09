'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Card from '@/components/Card';
import Button from '@/components/Button';
import { useEffect, useState } from 'react';
import { statsAPI } from '@/lib/api';
import type { Stats } from '@/types';
import { getGreeting } from '@/lib/utils';

export default function HomePage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await statsAPI.get();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: '🎯',
      title: 'Accurate Recognition',
      description: 'Advanced AI-powered face recognition with high accuracy',
    },
    {
      icon: '⚡',
      title: 'Real-time Detection',
      description: 'Instant face detection and attendance marking',
    },
    {
      icon: '📊',
      title: 'Analytics Dashboard',
      description: 'Comprehensive attendance tracking and reporting',
    },
    {
      icon: '🔒',
      title: 'Secure & Private',
      description: 'Your data is encrypted and stored securely',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
        >
          {getGreeting()}! 👋
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
        >
          Welcome to <span className="font-semibold text-primary-600">FaceAttend</span> -
          Your intelligent face recognition attendance system
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/attendance">
            <Button size="lg" className="w-full sm:w-auto">
              📸 Start Attendance
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              📊 View Dashboard
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Stats Cards */}
      {!loading && stats && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          <Card className="text-center">
            <div className="text-4xl mb-2">👥</div>
            <div className="text-3xl font-bold text-primary-600">{stats.total_users}</div>
            <div className="text-gray-600 mt-1">Registered Users</div>
          </Card>
          <Card className="text-center">
            <div className="text-4xl mb-2">📅</div>
            <div className="text-3xl font-bold text-green-600">{stats.today_attendance}</div>
            <div className="text-gray-600 mt-1">Today's Attendance</div>
          </Card>
          <Card className="text-center">
            <div className="text-4xl mb-2">📈</div>
            <div className="text-3xl font-bold text-blue-600">{stats.total_attendance}</div>
            <div className="text-gray-600 mt-1">Total Records</div>
          </Card>
        </motion.div>
      )}

      {/* Features Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
          Why Choose FaceAttend?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
            >
              <Card hover className="text-center h-full">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* How It Works */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.4 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold mb-8 text-gray-900">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { step: '1', title: 'Register', desc: 'Capture your face for registration' },
            { step: '2', title: 'Recognize', desc: 'System detects and identifies you' },
            { step: '3', title: 'Record', desc: 'Attendance marked automatically' },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
              className="relative"
            >
              <div className="bg-primary-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

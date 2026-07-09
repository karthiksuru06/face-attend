'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Toast from '@/components/Toast';
import { attendanceAPI, statsAPI, authAPI } from '@/lib/api';
import type { Attendance, Stats } from '@/types';
import { formatDate, formatTimestamp, downloadBlob, debounce } from '@/lib/utils';

export default function DashboardPage() {
  const [attendanceRecords, setAttendanceRecords] = useState<Attendance[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'info';
    visible: boolean;
  }>({ message: '', type: 'info', visible: false });

  useEffect(() => {
    setIsAuthenticated(authAPI.isAuthenticated());
    loadData();
  }, []);

  useEffect(() => {
    const debouncedSearch = debounce(() => {
      loadAttendance();
    }, 500);
    debouncedSearch();
  }, [searchName, searchDate]);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type, visible: true });
  };

  const loadData = async () => {
    await Promise.all([loadAttendance(), loadStats()]);
    setLoading(false);
  };

  const loadAttendance = async () => {
    try {
      const data = await attendanceAPI.getAll(
        searchDate || undefined,
        searchName || undefined,
        100
      );
      setAttendanceRecords(data);
    } catch (error) {
      console.error('Error loading attendance:', error);
      showToast('Error loading attendance records', 'error');
    }
  };

  const loadStats = async () => {
    try {
      const data = await statsAPI.get();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const handleExport = async () => {
    if (!isAuthenticated) {
      showToast('Please login as admin to export data', 'error');
      return;
    }

    setIsExporting(true);
    try {
      const blob = await attendanceAPI.exportCSV(searchDate || undefined);
      const filename = `attendance_${searchDate || 'all'}_${formatDate(new Date())}.csv`;
      downloadBlob(blob, filename);
      showToast('Attendance data exported successfully', 'success');
    } catch (error) {
      console.error('Error exporting:', error);
      showToast('Error exporting data. Please login as admin.', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  const handleClearFilters = () => {
    setSearchName('');
    setSearchDate('');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          📊 Attendance Dashboard
        </h1>
        <p className="text-gray-600">View and manage attendance records</p>
      </motion.div>

      {/* Stats Cards */}
      {stats && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <Card className="text-center">
            <div className="text-4xl mb-2">👥</div>
            <div className="text-3xl font-bold text-primary-600">{stats.total_users}</div>
            <div className="text-gray-600 mt-1">Total Users</div>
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

      {/* Filters and Export */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search by Name
              </label>
              <input
                type="text"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                placeholder="Enter name..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Date
              </label>
              <input
                type="date"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleClearFilters} variant="secondary">
                Clear
              </Button>
              <Button onClick={handleExport} isLoading={isExporting}>
                📥 Export CSV
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Attendance Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              Attendance Records
            </h2>
            <span className="text-sm text-gray-600">
              {attendanceRecords.length} record(s)
            </span>
          </div>

          {attendanceRecords.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-gray-600 text-lg">No attendance records found</p>
              <p className="text-gray-500 text-sm mt-2">
                {searchName || searchDate
                  ? 'Try adjusting your filters'
                  : 'Start marking attendance to see records here'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      ID
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Name
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Date
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Time
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Timestamp
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceRecords.map((record, index) => (
                    <motion.tr
                      key={record.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-3 px-4 text-gray-600">#{record.id}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">👤</span>
                          <span className="font-medium text-gray-900">
                            {record.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{record.date}</td>
                      <td className="py-3 px-4 text-gray-600">{record.time}</td>
                      <td className="py-3 px-4 text-gray-500 text-sm">
                        {formatTimestamp(record.timestamp)}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </motion.div>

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

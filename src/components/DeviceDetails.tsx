import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Monitor, Calendar, Filter, FileText, LogIn, Usb, Download, Trash2, CreditCard as Edit, AlertTriangle, CheckCircle } from 'lucide-react';
import Layout from './Layout';

const deviceData = {
  'device-001': {
    name: 'DESKTOP-ABC123',
    ip: '192.168.1.101',
    user: 'John Doe',
    status: 'healthy',
    os: 'Windows 11 Pro',
    lastActive: '2 minutes ago',
    uptime: '7 days, 14 hours',
    agent: 'v2.1.3'
  },
  'device-002': {
    name: 'LAPTOP-XYZ789',
    ip: '192.168.1.102',
    user: 'Jane Smith',
    status: 'warning',
    os: 'Windows 10 Pro',
    lastActive: '15 minutes ago',
    uptime: '2 days, 8 hours',
    agent: 'v2.1.2'
  }
};

const activities = [
  {
    id: 1,
    type: 'file_created',
    message: 'Created file: project_report.docx',
    timestamp: '2025-01-27 14:30:25',
    severity: 'info',
    details: 'File created in C:\\Users\\John\\Documents\\'
  },
  {
    id: 2,
    type: 'login',
    message: 'User login successful',
    timestamp: '2025-01-27 09:15:42',
    severity: 'info',
    details: 'Login from local console'
  },
  {
    id: 3,
    type: 'usb_connected',
    message: 'USB device connected',
    timestamp: '2025-01-27 11:22:18',
    severity: 'warning',
    details: 'SanDisk USB 3.0 (16GB) connected to port USB001'
  },
  {
    id: 4,
    type: 'file_deleted',
    message: 'Deleted 15 files from Downloads folder',
    timestamp: '2025-01-27 13:45:12',
    severity: 'warning',
    details: 'Bulk deletion detected in C:\\Users\\John\\Downloads\\'
  },
  {
    id: 5,
    type: 'download',
    message: 'Downloaded suspicious file',
    timestamp: '2025-01-27 10:33:07',
    severity: 'critical',
    details: 'File: malware_sample.exe flagged by security scanner'
  },
  {
    id: 6,
    type: 'file_modified',
    message: 'Modified system configuration',
    timestamp: '2025-01-27 08:20:33',
    severity: 'warning',
    details: 'Registry key modified: HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run'
  }
];

function DeviceDetails() {
  const { deviceId } = useParams();
  const navigate = useNavigate();
  const [dateFilter, setDateFilter] = useState('today');
  const [typeFilter, setTypeFilter] = useState('all');

  const device = deviceData[deviceId as keyof typeof deviceData];

  if (!device) {
    return (
      <Layout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Device not found</h2>
          <button
            onClick={() => navigate('/devices')}
            className="mt-4 text-blue-600 hover:text-blue-700"
          >
            ← Back to Devices
          </button>
        </div>
      </Layout>
    );
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'file_created':
      case 'file_modified':
        return <Edit className="h-4 w-4" />;
      case 'file_deleted':
        return <Trash2 className="h-4 w-4" />;
      case 'login':
        return <LogIn className="h-4 w-4" />;
      case 'usb_connected':
        return <Usb className="h-4 w-4" />;
      case 'download':
        return <Download className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-600 bg-red-100';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100';
      case 'info':
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const filteredActivities = activities.filter(activity => {
    const matchesType = typeFilter === 'all' || activity.type === typeFilter;
    // In a real app, you'd filter by date here
    return matchesType;
  });

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/devices')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{device.name}</h1>
            <p className="text-gray-600 mt-1">Device monitoring and activity timeline</p>
          </div>
        </div>

        {/* Device Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-3 rounded-full">
                <Monitor className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <div className="flex items-center space-x-2 mt-1">
                  {device.status === 'healthy' ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  )}
                  <span className="text-sm font-medium capitalize">{device.status}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div>
              <p className="text-sm text-gray-600">User</p>
              <p className="text-lg font-semibold text-gray-900 mt-1">{device.user}</p>
              <p className="text-xs text-gray-500 mt-1">{device.ip}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div>
              <p className="text-sm text-gray-600">System</p>
              <p className="text-lg font-semibold text-gray-900 mt-1">{device.os}</p>
              <p className="text-xs text-gray-500 mt-1">Agent {device.agent}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div>
              <p className="text-sm text-gray-600">Uptime</p>
              <p className="text-lg font-semibold text-gray-900 mt-1">{device.uptime}</p>
              <p className="text-xs text-gray-500 mt-1">Last seen: {device.lastActive}</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-gray-400" />
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="all">All Time</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Activities</option>
                <option value="file_created">File Created</option>
                <option value="file_modified">File Modified</option>
                <option value="file_deleted">File Deleted</option>
                <option value="login">Login Events</option>
                <option value="usb_connected">USB Events</option>
                <option value="download">Downloads</option>
              </select>
            </div>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Activity Timeline</h3>
            <p className="text-sm text-gray-600 mt-1">
              Showing {filteredActivities.length} activities
            </p>
          </div>
          
          <div className="divide-y divide-gray-100">
            {filteredActivities.map((activity) => (
              <div key={activity.id} className="p-6 flex items-start space-x-4">
                <div className={`p-2 rounded-full ${getSeverityColor(activity.severity)}`}>
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.message}
                    </p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      activity.severity === 'critical' ? 'bg-red-100 text-red-800' :
                      activity.severity === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {activity.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{activity.details}</p>
                  <p className="text-xs text-gray-500 mt-2">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default DeviceDetails;
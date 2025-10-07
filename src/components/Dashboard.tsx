import React from 'react';
import { 
  Monitor, 
  AlertTriangle, 
  FileText, 
  Shield, 
  TrendingUp, 
  Activity,
  CheckCircle,
  XCircle,
  Calendar,
  Clock,
  HardDrive,
  Wifi
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, AreaChart, Area } from 'recharts';
import Layout from './Layout';
import { useAuth } from '../contexts/AuthContext';

const activityData = [
  { name: 'Mon', logs: 1200, alerts: 5 },
  { name: 'Tue', logs: 1900, alerts: 8 },
  { name: 'Wed', logs: 1600, alerts: 3 },
  { name: 'Thu', logs: 2100, alerts: 12 },
  { name: 'Fri', logs: 1800, alerts: 6 },
  { name: 'Sat', logs: 900, alerts: 2 },
  { name: 'Sun', logs: 700, alerts: 1 },
];

const deviceStatusData = [
  { name: 'Secure', value: 85, color: '#10b981' },
  { name: 'At Risk', value: 12, color: '#f59e0b' },
  { name: 'Critical', value: 3, color: '#ef4444' },
];

// Employee-specific data
const employeeActivityData = [
  { name: 'Mon', files: 45, logins: 3, apps: 12 },
  { name: 'Tue', files: 52, logins: 2, apps: 15 },
  { name: 'Wed', files: 38, logins: 4, apps: 10 },
  { name: 'Thu', files: 61, logins: 3, apps: 18 },
  { name: 'Fri', files: 49, logins: 2, apps: 14 },
  { name: 'Sat', files: 12, logins: 1, apps: 5 },
  { name: 'Sun', files: 8, logins: 1, apps: 3 },
];

const employeeSecurityTrends = [
  { name: 'Week 1', score: 88 },
  { name: 'Week 2', score: 92 },
  { name: 'Week 3', score: 89 },
  { name: 'Week 4', score: 95 },
];

const employeeFileTypes = [
  { name: 'Documents', value: 45, color: '#3b82f6' },
  { name: 'Images', value: 25, color: '#10b981' },
  { name: 'Videos', value: 15, color: '#f59e0b' },
  { name: 'Others', value: 15, color: '#8b5cf6' },
];

const employeeHourlyActivity = [
  { hour: '9AM', activity: 20 },
  { hour: '10AM', activity: 45 },
  { hour: '11AM', activity: 60 },
  { hour: '12PM', activity: 35 },
  { hour: '1PM', activity: 25 },
  { hour: '2PM', activity: 55 },
  { hour: '3PM', activity: 70 },
  { hour: '4PM', activity: 50 },
  { hour: '5PM', activity: 30 },
];

function Dashboard() {
  const { user } = useAuth();

  // Different dashboard content based on user role
  if (user?.role === 'employee') {
    return (
      <Layout>
        <div className="space-y-8">
          {/* Employee Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Device Security</h1>
            <p className="text-gray-600 mt-2">Monitor your device security status and recent activities</p>
          </div>

          {/* Employee Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Security Score</p>
                  <p className="text-3xl font-bold text-green-600">95%</p>
                  <p className="text-sm text-green-600 mt-1">Excellent</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Last Scan</p>
                  <p className="text-lg font-bold text-gray-900">2 hours ago</p>
                  <p className="text-sm text-blue-600 mt-1">No threats found</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Device Status</p>
                  <p className="text-lg font-bold text-gray-900">Healthy</p>
                  <p className="text-sm text-green-600 mt-1">All systems normal</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <Monitor className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Files Today</p>
                  <p className="text-3xl font-bold text-gray-900">49</p>
                  <p className="text-sm text-blue-600 mt-1">+12 from yesterday</p>
                </div>
                <div className="bg-teal-100 p-3 rounded-full">
                  <FileText className="h-6 w-6 text-teal-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Employee Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Weekly Activity Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">My Weekly Activity</h3>
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={employeeActivityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="files" fill="#3b82f6" name="Files" />
                  <Bar dataKey="apps" fill="#10b981" name="Apps Used" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Security Score Trend */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Security Score Trend</h3>
                <TrendingUp className="h-5 w-5 text-gray-400" />
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={employeeSecurityTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[80, 100]} />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#10b981" 
                    fill="#10b981" 
                    fillOpacity={0.3}
                    name="Security Score"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Additional Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* File Types Distribution */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">File Types I Work With</h3>
                <HardDrive className="h-5 w-5 text-gray-400" />
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={employeeFileTypes}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {employeeFileTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {employeeFileTypes.map((item) => (
                  <div key={item.name} className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm text-gray-600">{item.name}: {item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hourly Activity Pattern */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">My Daily Activity Pattern</h3>
                <Clock className="h-5 w-5 text-gray-400" />
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={employeeHourlyActivity}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="activity" 
                    stroke="#8b5cf6" 
                    strokeWidth={3}
                    dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                    name="Activity Level"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Performance Insights */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">My Performance Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Wifi className="h-6 w-6 text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-blue-600">98.5%</p>
                <p className="text-sm text-gray-600">System Uptime</p>
                <p className="text-xs text-blue-600 mt-1">Excellent performance</p>
              </div>
              
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-green-600">0</p>
                <p className="text-sm text-gray-600">Security Violations</p>
                <p className="text-xs text-green-600 mt-1">Keep up the good work!</p>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <p className="text-2xl font-bold text-purple-600">+7%</p>
                <p className="text-sm text-gray-600">Productivity Score</p>
                <p className="text-xs text-purple-600 mt-1">Improved this week</p>
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">My Recent Activities</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {[
                {
                  id: 1,
                  type: 'info',
                  message: 'You logged in successfully',
                  time: '2 hours ago',
                  details: 'Login from local console'
                },
                {
                  id: 2,
                  type: 'info',
                  message: 'File report.docx modified',
                  time: '3 hours ago',
                  details: 'Modified in Documents folder'
                },
                {
                  id: 3,
                  type: 'warning',
                  message: 'USB device inserted',
                  time: '5 hours ago',
                  details: 'SanDisk USB 3.0 connected'
                }
              ].map((activity) => (
                <div key={activity.id} className="p-6 flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${
                    activity.type === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                  }`}>
                    {activity.type === 'warning' ? (
                      <AlertTriangle className={`h-5 w-5 text-yellow-600`} />
                    ) : (
                      <CheckCircle className={`h-5 w-5 text-blue-600`} />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.details} • {activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Admin Dashboard (existing code)
  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Security Operations Center</h1>
          <p className="text-gray-600 mt-2">Monitor your organization's device security in real-time</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Devices</p>
                <p className="text-3xl font-bold text-gray-900">247</p>
                <p className="text-sm text-green-600 mt-1">+12 this week</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Monitor className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Alerts</p>
                <p className="text-3xl font-bold text-gray-900">37</p>
                <p className="text-sm text-red-600 mt-1">+5 today</p>
              </div>
              <div className="bg-red-100 p-3 rounded-full">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Logs This Week</p>
                <p className="text-3xl font-bold text-gray-900">10.2K</p>
                <p className="text-sm text-blue-600 mt-1">+18% from last week</p>
              </div>
              <div className="bg-teal-100 p-3 rounded-full">
                <FileText className="h-6 w-6 text-teal-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Security Score</p>
                <p className="text-3xl font-bold text-gray-900">87%</p>
                <p className="text-sm text-green-600 mt-1">+2% improvement</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Activity Chart */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Weekly Activity</h3>
              <Activity className="h-5 w-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="logs" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="alerts" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Device Status Chart */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Device Status</h3>
              <TrendingUp className="h-5 w-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={deviceStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {deviceStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center space-x-6 mt-4">
              {deviceStatusData.map((item) => (
                <div key={item.name} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm text-gray-600">{item.name}: {item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Recent Security Alerts</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {[
              {
                id: 1,
                type: 'critical',
                message: 'Suspicious file deletion detected on DESKTOP-ABC123',
                time: '2 minutes ago',
                device: 'DESKTOP-ABC123',
                details: 'User John Doe deleted 50+ files in Downloads folder within 30 seconds',
                timestamp: '2025-01-27 14:30:25',
                actions: ['File deletion', 'Bulk operation', 'Suspicious pattern']
              },
              {
                id: 2,
                type: 'warning',
                message: 'Multiple failed login attempts on LAPTOP-XYZ789',
                time: '15 minutes ago',
                device: 'LAPTOP-XYZ789',
                details: 'User Jane Smith had 5 consecutive failed login attempts from IP 192.168.1.50',
                timestamp: '2025-01-27 14:15:42',
                actions: ['Failed authentication', 'Multiple attempts', 'Security breach attempt']
              },
              {
                id: 3,
                type: 'info',
                message: 'USB device connected to WORKSTATION-DEF456',
                time: '1 hour ago',
                device: 'WORKSTATION-DEF456',
                details: 'User Mike Johnson connected SanDisk USB 3.0 (16GB) to port USB001',
                timestamp: '2025-01-27 13:22:18',
                actions: ['Hardware connection', 'USB device', 'Data transfer possible']
              },
              {
                id: 4,
                type: 'critical',
                message: 'Malware signature detected in downloaded file',
                time: '2 hours ago',
                device: 'LAPTOP-GHI789',
                details: 'User Sarah Wilson downloaded suspicious_file.exe which was flagged as Trojan.Generic.123456',
                timestamp: '2025-01-27 12:33:07',
                actions: ['Malware detection', 'File quarantined', 'Threat neutralized']
              }
            ].map((alert) => (
              <div key={alert.id} className="p-6 flex items-center space-x-4">
                <div className={`p-2 rounded-full ${
                  alert.type === 'critical' ? 'bg-red-100' :
                  alert.type === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                }`}>
                  {alert.type === 'critical' ? (
                    <XCircle className={`h-5 w-5 text-red-600`} />
                  ) : alert.type === 'warning' ? (
                    <AlertTriangle className={`h-5 w-5 text-yellow-600`} />
                  ) : (
                    <CheckCircle className={`h-5 w-5 text-blue-600`} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {alert.device} • {alert.time}
                  </p>
                </div>
                <button 
                  onClick={() => {
                    alert(`Alert Details:

Device: ${alert.device}
Time: ${alert.timestamp}
Details: ${alert.details}

Actions Detected:
${alert.actions.map(action => `• ${action}`).join('\n')}

Severity: ${alert.type.toUpperCase()}`);
                  }}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
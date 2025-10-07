import React, { useState } from 'react';
import { 
  BarChart3, 
  Download, 
  Calendar, 
  FileText,
  TrendingUp,
  Shield,
  AlertTriangle,
  Users,
  Activity,
  CheckCircle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Layout from './Layout';
import { useAuth } from '../contexts/AuthContext';

const weeklyData = [
  { name: 'Week 1', devices: 240, alerts: 45, threats: 8 },
  { name: 'Week 2', devices: 245, alerts: 52, threats: 12 },
  { name: 'Week 3', devices: 247, alerts: 38, threats: 6 },
  { name: 'Week 4', devices: 250, alerts: 41, threats: 9 },
];

const threatData = [
  { name: 'Malware', value: 35, color: '#ef4444' },
  { name: 'Suspicious Files', value: 28, color: '#f59e0b' },
  { name: 'Unauthorized Access', value: 22, color: '#8b5cf6' },
  { name: 'Policy Violations', value: 15, color: '#06b6d4' },
];

const deviceComplianceData = [
  { name: 'Compliant', value: 87, color: '#10b981' },
  { name: 'Minor Issues', value: 10, color: '#f59e0b' },
  { name: 'Critical Issues', value: 3, color: '#ef4444' },
];

function Reports() {
  const { user } = useAuth();
  const [reportType, setReportType] = useState('security');
  const [dateRange, setDateRange] = useState('month');

  const generateReport = (format: 'pdf' | 'excel') => {
    // In a real app, this would generate and download the actual report
    const reportData = {
      type: reportType,
      dateRange: dateRange,
      generatedAt: new Date().toISOString(),
      summary: {
        totalDevices: 250,
        totalAlerts: 176,
        threatsDetected: 35,
        complianceScore: 87
      }
    };

    const filename = `safehex_${reportType}_report_${dateRange}.${format}`;
    
    // Mock download
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Employee Reports View
  if (user?.role === 'employee') {
    return (
      <Layout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Security Reports</h1>
              <p className="text-gray-600 mt-2">View your personal device security reports and recommendations</p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => generateReport('pdf')}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Download My Report</span>
              </button>
            </div>
          </div>

          {/* Personal Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 p-3 rounded-full">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">95%</p>
                  <p className="text-sm text-gray-600">Security Score</p>
                  <p className="text-xs text-green-600 mt-1">Excellent rating</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                  <p className="text-sm text-gray-600">Security Issues</p>
                  <p className="text-xs text-green-600 mt-1">All clear</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="bg-teal-100 p-3 rounded-full">
                  <TrendingUp className="h-6 w-6 text-teal-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">+5%</p>
                  <p className="text-sm text-gray-600">Score Improvement</p>
                  <p className="text-xs text-green-600 mt-1">This month</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Recommendations</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-900">Great job!</p>
                  <p className="text-sm text-green-700">Your device is secure and up to date.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-4 bg-yellow-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-900">Recommendation</p>
                  <p className="text-sm text-yellow-700">Consider enabling automatic updates for better security.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Report History */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">My Report History</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {[
                {
                  id: 1,
                  name: 'Personal Security Report - January 2025',
                  generated: '2025-01-27 10:30:00',
                  score: 95,
                  format: 'PDF'
                },
                {
                  id: 2,
                  name: 'Personal Security Report - December 2024',
                  generated: '2024-12-31 14:22:00',
                  score: 90,
                  format: 'PDF'
                }
              ].map((report) => (
                <div key={report.id} className="p-6 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <FileText className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{report.name}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Generated {report.generated} • Security Score: {report.score}%
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
                      {report.format}
                    </span>
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Admin Reports View (existing code)
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Security Reports & Analytics</h1>
            <p className="text-gray-600 mt-2">Generate comprehensive security and compliance reports</p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => generateReport('pdf')}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>PDF Report</span>
            </button>
            <button
              onClick={() => generateReport('excel')}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Excel Report</span>
            </button>
          </div>
        </div>

        {/* Report Configuration */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Report Configuration</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="security">Security Summary</option>
                <option value="compliance">Compliance Report</option>
                <option value="activity">Activity Report</option>
                <option value="threats">Threat Analysis</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-3 rounded-full">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">250</p>
                <p className="text-sm text-gray-600">Total Devices</p>
                <p className="text-xs text-green-600 mt-1">+5 this month</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-yellow-100 p-3 rounded-full">
                <AlertTriangle className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">176</p>
                <p className="text-sm text-gray-600">Total Alerts</p>
                <p className="text-xs text-red-600 mt-1">+12% from last month</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-red-100 p-3 rounded-full">
                <Shield className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">35</p>
                <p className="text-sm text-gray-600">Threats Detected</p>
                <p className="text-xs text-green-600 mt-1">-8% from last month</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 p-3 rounded-full">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">87%</p>
                <p className="text-sm text-gray-600">Compliance Score</p>
                <p className="text-xs text-green-600 mt-1">+3% improvement</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Weekly Trends */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Weekly Security Trends</h3>
              <BarChart3 className="h-5 w-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="devices" fill="#3b82f6" name="Devices" />
                <Bar dataKey="alerts" fill="#f59e0b" name="Alerts" />
                <Bar dataKey="threats" fill="#ef4444" name="Threats" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Threat Distribution */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Threat Distribution</h3>
              <Shield className="h-5 w-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={threatData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {threatData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {threatData.map((item) => (
                <div key={item.name} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm text-gray-600">{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Device Compliance */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Device Compliance Overview</h3>
            <FileText className="h-5 w-5 text-gray-400" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={deviceComplianceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {deviceComplianceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              {deviceComplianceData.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="font-medium text-gray-900">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-gray-900">{item.value}%</span>
                    <p className="text-sm text-gray-600">
                      {Math.round((item.value / 100) * 250)} devices
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Report History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Recent Reports</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {[
              {
                id: 1,
                name: 'Monthly Security Summary - January 2025',
                type: 'Security',
                generated: '2025-01-27 10:30:00',
                size: '2.4 MB',
                format: 'PDF'
              },
              {
                id: 2,
                name: 'Compliance Report - Q4 2024',
                type: 'Compliance',
                generated: '2025-01-15 14:22:00',
                size: '1.8 MB',
                format: 'Excel'
              },
              {
                id: 3,
                name: 'Threat Analysis - Week 3',
                type: 'Threats',
                generated: '2025-01-20 09:15:00',
                size: '3.1 MB',
                format: 'PDF'
              }
            ].map((report) => (
              <div key={report.id} className="p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{report.name}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {report.type} • Generated {report.generated} • {report.size}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
                    {report.format}
                  </span>
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Reports;
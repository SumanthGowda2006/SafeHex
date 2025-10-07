import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Calendar,
  FileText,
  AlertTriangle,
  Info,
  XCircle
} from 'lucide-react';
import Layout from './Layout';
import { useAuth } from '../contexts/AuthContext';

const logs = [
  {
    id: 1,
    timestamp: '2025-01-27 14:30:25.123',
    level: 'INFO',
    source: 'DESKTOP-ABC123',
    category: 'File System',
    message: 'File created: C:\\Users\\John\\Documents\\project_report.docx',
    user: 'John Doe',
    details: {
      action: 'CREATE',
      path: 'C:\\Users\\John\\Documents\\project_report.docx',
      size: '2.4 MB',
      hash: 'sha256:a1b2c3d4...'
    }
  },
  {
    id: 2,
    timestamp: '2025-01-27 14:28:15.456',
    level: 'WARNING',
    source: 'LAPTOP-XYZ789',
    category: 'Authentication',
    message: 'Failed login attempt detected',
    user: 'Unknown',
    details: {
      attempts: 3,
      source_ip: '192.168.1.50',
      username: 'admin'
    }
  },
  {
    id: 3,
    timestamp: '2025-01-27 14:25:42.789',
    level: 'ERROR',
    source: 'WORKSTATION-DEF456',
    category: 'Security',
    message: 'Malware signature detected in downloaded file',
    user: 'Mike Johnson',
    details: {
      file: 'suspicious_file.exe',
      threat: 'Trojan.Generic.123456',
      action: 'QUARANTINED'
    }
  },
  {
    id: 4,
    timestamp: '2025-01-27 14:22:18.321',
    level: 'INFO',
    source: 'DESKTOP-ABC123',
    category: 'Hardware',
    message: 'USB device connected',
    user: 'John Doe',
    details: {
      device: 'SanDisk USB 3.0',
      capacity: '16GB',
      port: 'USB001'
    }
  },
  {
    id: 5,
    timestamp: '2025-01-27 14:20:33.654',
    level: 'WARNING',
    source: 'LAPTOP-GHI789',
    category: 'File System',
    message: 'Bulk file deletion detected',
    user: 'Sarah Wilson',
    details: {
      count: 15,
      location: 'C:\\Users\\Sarah\\Downloads\\',
      duration: '2 seconds'
    }
  }
];

const employeeLogs = [
  {
    id: 1,
    timestamp: '2025-01-27 14:30:25.123',
    level: 'INFO',
    category: 'File System',
    message: 'You created file: project_report.docx',
    details: {
      action: 'CREATE',
      path: 'C:\\Users\\John\\Documents\\project_report.docx',
      size: '2.4 MB'
    }
  },
  {
    id: 2,
    timestamp: '2025-01-27 09:15:42.456',
    level: 'INFO',
    category: 'Authentication',
    message: 'You logged in successfully',
    details: {
      source: 'Local console',
      session_duration: '8 hours'
    }
  },
  {
    id: 3,
    timestamp: '2025-01-27 11:22:18.321',
    level: 'WARNING',
    category: 'Hardware',
    message: 'You connected a USB device',
    details: {
      device: 'SanDisk USB 3.0',
      capacity: '16GB',
      port: 'USB001'
    }
  }
];
function LogViewer() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedLog, setSelectedLog] = useState<any>(null);

  // Use different logs based on user role
  const currentLogs = user?.role === 'employee' ? employeeLogs : logs;
  
  const filteredLogs = currentLogs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (log.source && log.source.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (log.user && log.user.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLevel = levelFilter === 'all' || log.level === levelFilter;
    const matchesCategory = categoryFilter === 'all' || log.category === categoryFilter;
    return matchesSearch && matchesLevel && matchesCategory;
  });

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'ERROR':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'WARNING':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case 'INFO':
        return <Info className="h-4 w-4 text-blue-600" />;
      default:
        return <FileText className="h-4 w-4 text-gray-600" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'ERROR':
        return 'bg-red-100 text-red-800';
      case 'WARNING':
        return 'bg-yellow-100 text-yellow-800';
      case 'INFO':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const exportLogs = (format: 'csv' | 'json') => {
    const data = filteredLogs.map(log => ({
      timestamp: log.timestamp,
      level: log.level,
      source: log.source,
      category: log.category,
      message: log.message,
      user: log.user
    }));

    let content: string;
    let filename: string;
    let mimeType: string;

    if (format === 'csv') {
      const headers = Object.keys(data[0]).join(',');
      const rows = data.map(row => Object.values(row).join(',')).join('\n');
      content = `${headers}\n${rows}`;
      filename = 'safehex_logs.csv';
      mimeType = 'text/csv';
    } else {
      content = JSON.stringify(data, null, 2);
      filename = 'safehex_logs.json';
      mimeType = 'application/json';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {user?.role === 'employee' ? 'My Activity Log' : 'System Logs & Activities'}
            </h1>
            <p className="text-gray-600 mt-2">
              {user?.role === 'employee' 
                ? 'View your device activities and system events' 
                : 'Search and analyze system logs from all devices in real-time'
              }
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => exportLogs('csv')}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={() => exportLogs('json')}
              className="flex items-center space-x-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder={user?.role === 'employee' ? "Search your activities..." : "Search logs, devices, or users..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Level Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Levels</option>
                <option value="ERROR">Error</option>
                <option value="WARNING">Warning</option>
                <option value="INFO">Info</option>
              </select>
            </div>

            {/* Category Filter */}
            <div className="relative">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Categories</option>
                <option value="File System">File System</option>
                <option value="Authentication">Authentication</option>
                <option value="Security">Security</option>
                <option value="Hardware">Hardware</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-100 p-2 rounded-full">
                <Info className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">
                  {currentLogs.filter(l => l.level === 'INFO').length}
                </p>
                <p className="text-xs text-gray-600">Info</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-2">
              <div className="bg-yellow-100 p-2 rounded-full">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">
                  {currentLogs.filter(l => l.level === 'WARNING').length}
                </p>
                <p className="text-xs text-gray-600">Warnings</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-2">
              <div className="bg-red-100 p-2 rounded-full">
                <XCircle className="h-4 w-4 text-red-600" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">
                  {currentLogs.filter(l => l.level === 'ERROR').length}
                </p>
                <p className="text-xs text-gray-600">Errors</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-2">
              <div className="bg-gray-100 p-2 rounded-full">
                <FileText className="h-4 w-4 text-gray-600" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{filteredLogs.length}</p>
                <p className="text-xs text-gray-600">Total Logs</p>
              </div>
            </div>
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Timestamp
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Level
                  </th>
                  {user?.role === 'admin' && (
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Source
                    </th>
                  )}
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Message
                  </th>
                  {user?.role === 'admin' && (
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredLogs.map((log) => (
                  <tr 
                    key={log.id} 
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedLog(log)}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900 font-mono">
                      {log.timestamp}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        {getLevelIcon(log.level)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(log.level)}`}>
                          {log.level}
                        </span>
                      </div>
                    </td>
                    {user?.role === 'admin' && (
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {log.source}
                      </td>
                    )}
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {log.category}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 max-w-md truncate">
                      {log.message}
                    </td>
                    {user?.role === 'admin' && (
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {log.user}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Log Details Modal */}
        {selectedLog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Log Details</h3>
                  <button
                    onClick={() => setSelectedLog(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircle className="h-6 w-6" />
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Timestamp</label>
                    <p className="text-sm text-gray-900 font-mono">{selectedLog.timestamp}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Level</label>
                    <div className="flex items-center space-x-2 mt-1">
                      {getLevelIcon(selectedLog.level)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(selectedLog.level)}`}>
                        {selectedLog.level}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Source</label>
                    <p className="text-sm text-gray-900">{selectedLog.source}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Category</label>
                    <p className="text-sm text-gray-900">{selectedLog.category}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">User</label>
                    <p className="text-sm text-gray-900">{selectedLog.user}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Message</label>
                  <p className="text-sm text-gray-900 mt-1">{selectedLog.message}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Details</label>
                  <pre className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg mt-1 overflow-x-auto">
                    {JSON.stringify(selectedLog.details, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default LogViewer;
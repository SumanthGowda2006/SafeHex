import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Monitor, 
  Search, 
  Filter, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Eye,
  MoreVertical,
  Plus,
  Trash2
} from 'lucide-react';
import Layout from './Layout';
import { useAuth } from '../contexts/AuthContext';

const initialDevices = [
  {
    id: 'device-001',
    name: 'DESKTOP-ABC123',
    ip: '192.168.1.101',
    user: 'John Doe',
    status: 'healthy',
    lastActive: '2 minutes ago',
    os: 'Windows 11',
    alerts: 0
  },
  {
    id: 'device-002',
    name: 'LAPTOP-XYZ789',
    ip: '192.168.1.102',
    user: 'Jane Smith',
    status: 'warning',
    lastActive: '15 minutes ago',
    os: 'Windows 10',
    alerts: 3
  },
  {
    id: 'device-003',
    name: 'WORKSTATION-DEF456',
    ip: '192.168.1.103',
    user: 'Mike Johnson',
    status: 'healthy',
    lastActive: '5 minutes ago',
    os: 'Windows 11',
    alerts: 0
  },
  {
    id: 'device-004',
    name: 'LAPTOP-GHI789',
    ip: '192.168.1.104',
    user: 'Sarah Wilson',
    status: 'critical',
    lastActive: '1 hour ago',
    os: 'Windows 10',
    alerts: 8
  },
  {
    id: 'device-005',
    name: 'DESKTOP-JKL012',
    ip: '192.168.1.105',
    user: 'David Brown',
    status: 'healthy',
    lastActive: '30 minutes ago',
    os: 'Windows 11',
    alerts: 1
  }
];

function DevicesPage() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [devices, setDevices] = useState(initialDevices);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDevice, setNewDevice] = useState({
    name: '',
    ip: '',
    user: '',
    os: 'Windows 11'
  });
  const navigate = useNavigate();

  // Redirect employees - they shouldn't access device management
  if (user?.role === 'employee') {
    return (
      <Layout>
        <div className="text-center py-12">
          <Monitor className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Restricted</h2>
          <p className="text-gray-600 mb-4">
            Device management is only available to administrators.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Dashboard
          </button>
        </div>
      </Layout>
    );
  }

  const addDevice = () => {
    if (!newDevice.name || !newDevice.ip || !newDevice.user) {
      alert('Please fill in all required fields');
      return;
    }

    // Generate a unique device ID and use admin's room ID
    const deviceId = `DEV-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    
    const device = {
      id: deviceId,
      name: newDevice.name,
      ip: newDevice.ip,
      user: newDevice.user,
      status: 'healthy' as const,
      lastActive: 'Just added',
      os: newDevice.os,
      alerts: 0
    };

    setDevices([...devices, device]);
    
    // Also add the device to the global devices registry with admin's room ID
    if (user?.roomId) {
      // In a real app, this would be an API call to register the device
      console.log(`Device ${deviceId} registered to room ${user.roomId}`);
    }
    
    setNewDevice({ name: '', ip: '', user: '', os: 'Windows 11' });
    setShowAddModal(false);
    alert(`Device added successfully!\n\nDevice ID: ${deviceId}\nRoom ID: ${user?.roomId}\n\nPlease share these credentials with ${newDevice.user}:\n- Device ID: ${deviceId}\n- Room ID: ${user?.roomId}`);
  };

  const removeDevice = (deviceId: string) => {
    if (confirm('Are you sure you want to remove this device?')) {
      setDevices(devices.filter(d => d.id !== deviceId));
      alert('Device removed successfully!');
    }
  };
  const filteredDevices = devices.filter(device => {
    const matchesSearch = device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         device.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         device.ip.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || device.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case 'critical':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Monitor className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case 'healthy':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'warning':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case 'critical':
        return `${baseClasses} bg-red-100 text-red-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Device Management</h1>
            <p className="text-gray-600 mt-2">Monitor all registered employee devices</p>
          </div>
          <div className="flex items-center space-x-4">
           <button
  onClick={() => setShowAddModal(true)}
  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
>
  <Plus className="h-4 w-4 mr-2" />
  Add Device
</button>

            <span className="text-sm text-gray-500">
              {filteredDevices.length} of {devices.length} devices
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search devices, users, or IP addresses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Status</option>
                <option value="healthy">Healthy</option>
                <option value="warning">Warning</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>
        </div>

        {/* Devices Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Device
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Active
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Alerts
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredDevices.map((device) => (
                  <tr key={device.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="bg-blue-100 p-2 rounded-lg">
                          <Monitor className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{device.name}</p>
                          <p className="text-xs text-gray-500">{device.ip} • {device.os}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-900">{device.user}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(device.status)}
                        <span className={getStatusBadge(device.status)}>
                          {device.status.charAt(0).toUpperCase() + device.status.slice(1)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-900">{device.lastActive}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        {device.alerts > 0 ? (
                          <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                            {device.alerts} alerts
                          </span>
                        ) : (
                          <span className="text-sm text-gray-500">No alerts</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => navigate(`/devices/${device.id}`)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => removeDevice(device.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Remove Device"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <button
                          className="p-2 text-gray-400 hover:bg-gray-50 rounded-lg transition-colors"
                          title="More Options"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {devices.filter(d => d.status === 'healthy').length}
                </p>
                <p className="text-sm text-gray-600">Healthy Devices</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-yellow-100 p-3 rounded-full">
                <AlertTriangle className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {devices.filter(d => d.status === 'warning').length}
                </p>
                <p className="text-sm text-gray-600">Warning Devices</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-red-100 p-3 rounded-full">
                <XCircle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {devices.filter(d => d.status === 'critical').length}
                </p>
                <p className="text-sm text-gray-600">Critical Devices</p>
              </div>
            </div>
          </div>
        </div>

        {/* Add Device Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">Add New Device</h3>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Device Name *</label>
                  <input
                    type="text"
                    value={newDevice.name}
                    onChange={(e) => setNewDevice({...newDevice, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., DESKTOP-ABC123"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">IP Address *</label>
                  <input
                    type="text"
                    value={newDevice.ip}
                    onChange={(e) => setNewDevice({...newDevice, ip: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 192.168.1.100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">User Name *</label>
                  <input
                    type="text"
                    value={newDevice.user}
                    onChange={(e) => setNewDevice({...newDevice, user: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Operating System</label>
                  <select
                    value={newDevice.os}
                    onChange={(e) => setNewDevice({...newDevice, os: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Windows 11">Windows 11</option>
                    <option value="Windows 10">Windows 10</option>
                    <option value="macOS">macOS</option>
                    <option value="Linux">Linux</option>
                  </select>
                </div>
                <div className="flex space-x-4 pt-4">
                  <button
                    onClick={addDevice}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Add Device
                  </button>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default DevicesPage;
import React, { useState } from 'react';
import { Settings as SettingsIcon, User, Bell, Shield, Monitor, Save, Trash2, Plus, CreditCard as Edit, Building } from 'lucide-react';
import Layout from './Layout';
import { useAuth } from '../contexts/AuthContext';

function Settings() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [alertThresholds, setAlertThresholds] = useState({
    fileDeletions: 100,
    failedLogins: 5,
    suspiciousDownloads: 10,
    usbConnections: 3
  });

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'alerts', name: 'Alert Settings', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'devices', name: 'Device Management', icon: Monitor },
  ];

  const connectedDevices = [
    {
      id: 'device-001',
      name: 'DESKTOP-ABC123',
      user: 'John Doe',
      status: 'active',
      lastSeen: '2 minutes ago',
      agentVersion: 'v2.1.3'
    },
    {
      id: 'device-002',
      name: 'LAPTOP-XYZ789',
      user: 'Jane Smith',
      status: 'active',
      lastSeen: '15 minutes ago',
      agentVersion: 'v2.1.2'
    },
    {
      id: 'device-003',
      name: 'WORKSTATION-DEF456',
      user: 'Mike Johnson',
      status: 'inactive',
      lastSeen: '2 hours ago',
      agentVersion: 'v2.1.3'
    }
  ];

  const removeDevice = (deviceId: string, deviceName: string) => {
    if (confirm(`Are you sure you want to remove ${deviceName}? This action cannot be undone.`)) {
      alert(`Device ${deviceName} has been removed from monitoring.`);
      // In a real app, this would remove the device from the backend
    }
  };
  const handleSaveAlertSettings = () => {
    // In a real app, this would save to backend
    alert('Alert settings saved successfully!');
  };

  // Employee Settings View
  if (user?.role === 'employee') {
    const employeeTabs = [
      { id: 'profile', name: 'Profile', icon: User },
      { id: 'notifications', name: 'Notifications', icon: Bell },
      { id: 'device', name: 'My Device', icon: Monitor },
    ];

    return (
      <Layout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Settings</h1>
            <p className="text-gray-600 mt-2">Manage your profile and notification preferences</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <nav className="space-y-1">
                {employeeTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-600 border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <tab.icon className="h-5 w-5" />
                    <span className="font-medium">{tab.name}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Profile Information</h3>
                    <div className="space-y-6">
                      <div className="flex items-center space-x-6">
                        <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center">
                          <User className="h-10 w-10 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-gray-900">{user?.name}</h4>
                          <p className="text-gray-600">{user?.email}</p>
                          <p className="text-sm text-gray-500">{user?.department}</p>
                          <p className="text-sm text-gray-500">Device: {user?.deviceId}</p>
                          {user?.companyName && (
                            <p className="text-sm text-blue-600 flex items-center space-x-1">
                              <Building className="h-3 w-3" />
                              <span>{user.companyName}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                          <input
                            type="text"
                            defaultValue={user?.name}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                          <input
                            type="email"
                            defaultValue={user?.email}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            disabled
                          />
                          <p className="text-xs text-gray-500 mt-1">Contact admin to change email</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                          <input
                            type="text"
                            defaultValue={user?.department}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Device ID</label>
                          <input
                            type="text"
                            defaultValue={user?.deviceId}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                            disabled
                          />
                          <p className="text-xs text-gray-500 mt-1">Assigned by system administrator</p>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                          <Save className="h-4 w-4" />
                          <span>Save Changes</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* My Device Tab */}
                {activeTab === 'device' && (
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">My Device Management</h3>
                    <div className="space-y-6">
                      <p className="text-gray-600">
                        Manage your registered device and monitoring preferences.
                      </p>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="bg-blue-100 p-2 rounded-lg">
                              <Monitor className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">My Device</p>
                              <p className="text-xs text-gray-600">Device ID: {user?.deviceId}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeDevice(user?.deviceId || '', 'My Device')}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Remove Device"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <h4 className="text-sm font-medium text-yellow-900 mb-2">Important Notice</h4>
                        <p className="text-sm text-yellow-700">
                          Removing your device will stop security monitoring and you won't receive alerts or reports. 
                          Contact your administrator if you need to re-register your device.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {/* Notifications Tab */}
                {activeTab === 'notifications' && (
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Preferences</h3>
                    <div className="space-y-6">
                      <p className="text-gray-600">
                        Configure how you want to receive security alerts and updates.
                      </p>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-gray-900">Email Notifications</p>
                            <p className="text-xs text-gray-600">Receive security alerts via email</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-gray-900">Security Recommendations</p>
                            <p className="text-xs text-gray-600">Get tips to improve your device security</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-gray-900">Weekly Reports</p>
                            <p className="text-xs text-gray-600">Receive weekly security summary reports</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                          <Save className="h-4 w-4" />
                          <span>Save Preferences</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Admin Settings View (existing code)
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
          <p className="text-gray-600 mt-2">Manage your account and system preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-50 text-blue-600 border border-blue-200'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  <span className="font-medium">{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Profile Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-6">
                      <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center">
                        <User className="h-10 w-10 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-gray-900">{user?.name}</h4>
                        <p className="text-gray-600">{user?.email}</p>
                        <p className="text-sm text-gray-500 capitalize">Role: {user?.role}</p>
                        {user?.companyName && (
                          <p className="text-sm text-blue-600 flex items-center space-x-1">
                            <Building className="h-3 w-3" />
                            <span>{user.companyName}</span>
                          </p>
                        )}
                        {user?.roomId && (
                          <p className="text-xs text-gray-400">Room: {user.roomId}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input
                          type="text"
                          defaultValue={user?.name}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <input
                          type="email"
                          defaultValue={user?.email}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <input
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                        <input
                          type="text"
                          placeholder="IT Security"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                        <Save className="h-4 w-4" />
                        <span>Save Changes</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Alert Settings Tab */}
              {activeTab === 'alerts' && (
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Alert Thresholds</h3>
                  <div className="space-y-6">
                    <p className="text-gray-600">
                      Configure when to trigger security alerts based on suspicious activity patterns.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          File Deletions (per minute)
                        </label>
                        <input
                          type="number"
                          value={alertThresholds.fileDeletions}
                          onChange={(e) => setAlertThresholds({
                            ...alertThresholds,
                            fileDeletions: parseInt(e.target.value)
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Alert when more than this many files are deleted in one minute
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Failed Login Attempts
                        </label>
                        <input
                          type="number"
                          value={alertThresholds.failedLogins}
                          onChange={(e) => setAlertThresholds({
                            ...alertThresholds,
                            failedLogins: parseInt(e.target.value)
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Alert after this many consecutive failed login attempts
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Suspicious Downloads (per hour)
                        </label>
                        <input
                          type="number"
                          value={alertThresholds.suspiciousDownloads}
                          onChange={(e) => setAlertThresholds({
                            ...alertThresholds,
                            suspiciousDownloads: parseInt(e.target.value)
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Alert when suspicious files are downloaded frequently
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          USB Connections (per hour)
                        </label>
                        <input
                          type="number"
                          value={alertThresholds.usbConnections}
                          onChange={(e) => setAlertThresholds({
                            ...alertThresholds,
                            usbConnections: parseInt(e.target.value)
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Alert when multiple USB devices are connected frequently
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button 
                        onClick={handleSaveAlertSettings}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                      >
                        <Save className="h-4 w-4" />
                        <span>Save Alert Settings</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Security Settings</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-md font-medium text-gray-900 mb-4">Password Settings</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                          <input
                            type="password"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                          <input
                            type="password"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                          <input
                            type="password"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-6">
                      <h4 className="text-md font-medium text-gray-900 mb-4">Two-Factor Authentication</h4>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-gray-900">Enable 2FA</p>
                          <p className="text-xs text-gray-600">Add an extra layer of security to your account</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                        <Save className="h-4 w-4" />
                        <span>Update Security Settings</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Device Management Tab */}
              {activeTab === 'devices' && (
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Connected Devices</h3>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                      <Plus className="h-4 w-4" />
                      <span>Add Device</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {connectedDevices.map((device) => (
                      <div key={device.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="bg-blue-100 p-3 rounded-full">
                            <Monitor className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{device.name}</p>
                            <p className="text-xs text-gray-600">{device.user} • Agent {device.agentVersion}</p>
                            <p className="text-xs text-gray-500">Last seen: {device.lastSeen}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            device.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {device.status}
                          </span>
                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            onClick={() => removeDevice(device.id, device.name)}
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h4 className="text-sm font-medium text-blue-900 mb-2">Agent Installation</h4>
                    <p className="text-sm text-blue-700 mb-3">
                      To monitor a new device, download and install the SecureWatch agent:
                    </p>
                    <div className="flex space-x-2">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                        Download Windows Agent
                      </button>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                        Download macOS Agent
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Settings;
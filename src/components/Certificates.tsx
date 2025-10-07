import React, { useState } from 'react';
import { 
  Award, 
  Download, 
  Search, 
  Plus,
  CheckCircle,
  XCircle,
  Calendar,
  User,
  Monitor
} from 'lucide-react';
import Layout from './Layout';
import { useAuth } from '../contexts/AuthContext';

const initialCertificates = [
  {
    id: 'cert-001',
    deviceId: 'device-001',
    deviceName: 'DESKTOP-ABC123',
    user: 'John Doe',
    status: 'valid',
    issueDate: '2025-01-15',
    expiryDate: '2025-04-15',
    securityScore: 95,
    lastScan: '2025-01-27 14:30:00',
    vulnerabilities: 0
  },
  {
    id: 'cert-002',
    deviceId: 'device-003',
    deviceName: 'WORKSTATION-DEF456',
    user: 'Mike Johnson',
    status: 'valid',
    issueDate: '2025-01-20',
    expiryDate: '2025-04-20',
    securityScore: 88,
    lastScan: '2025-01-27 12:15:00',
    vulnerabilities: 2
  },
  {
    id: 'cert-003',
    deviceId: 'device-005',
    deviceName: 'DESKTOP-JKL012',
    user: 'David Brown',
    status: 'expired',
    issueDate: '2024-10-15',
    expiryDate: '2025-01-15',
    securityScore: 72,
    lastScan: '2025-01-25 16:45:00',
    vulnerabilities: 8
  }
];

// Mock devices for certificate issuance
const availableDevices = [
  { id: 'device-002', name: 'LAPTOP-XYZ789', user: 'Jane Smith' },
  { id: 'device-004', name: 'LAPTOP-GHI789', user: 'Sarah Wilson' }
];
function Certificates() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [certificates, setCertificates] = useState(initialCertificates);
  const [newCertificate, setNewCertificate] = useState({
    deviceId: '',
    validityPeriod: '3'
  });

  // Filter certificates based on user role
  const userCertificates = user?.role === 'employee' 
    ? certificates.filter(cert => cert.deviceId === user.deviceId)
    : certificates;

  const filteredCertificates = userCertificates.filter(cert => {
    const matchesSearch = cert.deviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || cert.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const issueCertificate = () => {
    if (!newCertificate.deviceId) {
      alert('Please select a device');
      return;
    }

    const selectedDevice = availableDevices.find(d => d.id === newCertificate.deviceId);
    if (!selectedDevice) return;

    const issueDate = new Date();
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + parseInt(newCertificate.validityPeriod));

    const certificate = {
      id: `cert-${Date.now()}`,
      deviceId: selectedDevice.id,
      deviceName: selectedDevice.name,
      user: selectedDevice.user,
      status: 'valid' as const,
      issueDate: issueDate.toISOString().split('T')[0],
      expiryDate: expiryDate.toISOString().split('T')[0],
      securityScore: Math.floor(Math.random() * 20) + 80, // Random score between 80-100
      lastScan: new Date().toISOString().replace('T', ' ').split('.')[0],
      vulnerabilities: Math.floor(Math.random() * 3) // Random 0-2 vulnerabilities
    };

    setCertificates([...certificates, certificate]);
    setNewCertificate({ deviceId: '', validityPeriod: '3' });
    setShowIssueModal(false);
    alert('Certificate issued successfully!');
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'valid':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'expired':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Award className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case 'valid':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'expired':
        return `${baseClasses} bg-red-100 text-red-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const downloadCertificate = (certificate: any) => {
    // Mock certificate generation
    const certData = {
      certificateId: certificate.id,
      deviceName: certificate.deviceName,
      user: certificate.user,
      issueDate: certificate.issueDate,
      expiryDate: certificate.expiryDate,
      securityScore: certificate.securityScore,
      status: certificate.status,
      issuer: 'SecureWatch Security Authority',
      signature: 'SHA256:a1b2c3d4e5f6...'
    };

    const content = `
SECUREWATCH DEVICE SECURITY CERTIFICATE

Certificate ID: ${certData.certificateId}
Device: ${certData.deviceName}
User: ${certData.user}
Issue Date: ${certData.issueDate}
Expiry Date: ${certData.expiryDate}
Security Score: ${certData.securityScore}/100
Status: ${certData.status.toUpperCase()}

Issued by: ${certData.issuer}
Digital Signature: ${certData.signature}

This certificate verifies that the above device has passed
SecureWatch security compliance checks as of the issue date.
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `securewatch_certificate_${certificate.deviceName}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Employee Certificate View
  if (user?.role === 'employee') {
    const myCertificate = certificates.find(cert => cert.deviceId === user.deviceId);
    
    return (
      <Layout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Security Certificate</h1>
            <p className="text-gray-600 mt-2">View and download your device security certificate</p>
          </div>

          {myCertificate ? (
            <>
              {/* Certificate Status */}
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <div className="text-center">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
                    myCertificate.status === 'valid' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    <Award className={`h-10 w-10 ${
                      myCertificate.status === 'valid' ? 'text-green-600' : 'text-red-600'
                    }`} />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Device Security Certificate
                  </h2>
                  <p className="text-gray-600 mb-4">Certificate ID: {myCertificate.id}</p>
                  <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
                    myCertificate.status === 'valid' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {getStatusIcon(myCertificate.status)}
                    <span className="ml-2 capitalize">{myCertificate.status}</span>
                  </div>
                </div>
              </div>

              {/* Certificate Details */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Certificate Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Device Name</label>
                    <p className="text-lg font-semibold text-gray-900">{myCertificate.deviceName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Security Score</label>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="w-24 bg-gray-200 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full ${
                            myCertificate.securityScore >= 90 ? 'bg-green-600' :
                            myCertificate.securityScore >= 70 ? 'bg-yellow-600' : 'bg-red-600'
                          }`}
                          style={{ width: `${myCertificate.securityScore}%` }}
                        ></div>
                      </div>
                      <span className="text-lg font-bold text-gray-900">{myCertificate.securityScore}%</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Issue Date</label>
                    <p className="text-sm text-gray-900">{myCertificate.issueDate}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Expiry Date</label>
                    <p className="text-sm text-gray-900">{myCertificate.expiryDate}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Last Scan</label>
                    <p className="text-sm text-gray-900">{myCertificate.lastScan}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Vulnerabilities</label>
                    <p className="text-sm text-gray-900">{myCertificate.vulnerabilities}</p>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <button
                    onClick={() => downloadCertificate(myCertificate)}
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Download className="h-5 w-5" />
                    <span>Download My Certificate</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-gray-400" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">No Certificate Available</h2>
              <p className="text-gray-600">
                Your device hasn't been issued a security certificate yet. 
                Please contact your system administrator.
              </p>
            </div>
          )}
        </div>
      </Layout>
    );
  }

  // Admin Certificate Management View (existing code)
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Certificate Management</h1>
            <p className="text-gray-600 mt-2">Manage and issue device security certificates</p>
          </div>
          <button
            onClick={() => setShowIssueModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Issue Certificate</span>
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search certificates by device or user..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Status</option>
                <option value="valid">Valid</option>
                <option value="expired">Expired</option>
              </select>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {certificates.filter(c => c.status === 'valid').length}
                </p>
                <p className="text-sm text-gray-600">Valid Certificates</p>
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
                  {certificates.filter(c => c.status === 'expired').length}
                </p>
                <p className="text-sm text-gray-600">Expired Certificates</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-3 rounded-full">
                <Award className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{certificates.length}</p>
                <p className="text-sm text-gray-600">Total Certificates</p>
              </div>
            </div>
          </div>
        </div>

        {/* Certificates Table */}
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
                    Security Score
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Expiry Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredCertificates.map((certificate) => (
                  <tr key={certificate.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="bg-blue-100 p-2 rounded-lg">
                          <Monitor className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{certificate.deviceName}</p>
                          <p className="text-xs text-gray-500">ID: {certificate.deviceId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-900">{certificate.user}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(certificate.status)}
                        <span className={getStatusBadge(certificate.status)}>
                          {certificate.status.charAt(0).toUpperCase() + certificate.status.slice(1)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              certificate.securityScore >= 90 ? 'bg-green-600' :
                              certificate.securityScore >= 70 ? 'bg-yellow-600' : 'bg-red-600'
                            }`}
                            style={{ width: `${certificate.securityScore}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {certificate.securityScore}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-900">{certificate.expiryDate}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedCertificate(certificate)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Award className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => downloadCertificate(certificate)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Download Certificate"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Certificate Details Modal */}
        {selectedCertificate && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Security Certificate Details</h3>
                  <button
                    onClick={() => setSelectedCertificate(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircle className="h-6 w-6" />
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-6">
                {/* Certificate Header */}
                <div className="text-center border-2 border-dashed border-gray-200 p-6 rounded-lg">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    SafeHex Security Certificate
                  </h4>
                  <p className="text-gray-600">Certificate ID: {selectedCertificate.id}</p>
                </div>

                {/* Certificate Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Device Name</label>
                    <p className="text-sm text-gray-900 font-mono">{selectedCertificate.deviceName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">User</label>
                    <p className="text-sm text-gray-900">{selectedCertificate.user}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Issue Date</label>
                    <p className="text-sm text-gray-900">{selectedCertificate.issueDate}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Expiry Date</label>
                    <p className="text-sm text-gray-900">{selectedCertificate.expiryDate}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Security Score</label>
                    <p className="text-sm text-gray-900 font-bold">{selectedCertificate.securityScore}%</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Vulnerabilities</label>
                    <p className="text-sm text-gray-900">{selectedCertificate.vulnerabilities}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => downloadCertificate(selectedCertificate)}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Certificate</span>
                  </button>
                  <button
                    onClick={() => setSelectedCertificate(null)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Issue Certificate Modal */}
        {showIssueModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Issue New Certificate</h3>
                  <button
                    onClick={() => setShowIssueModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircle className="h-6 w-6" />
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Device</label>
                  <select 
                    value={newCertificate.deviceId}
                    onChange={(e) => setNewCertificate({...newCertificate, deviceId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    value={newCertificate.deviceId}
                    onChange={(e) => setNewCertificate({...newCertificate, deviceId: e.target.value})}
                    <option>Select a device...</option>
                    {availableDevices.map(device => (
                      <option key={device.id} value={device.id}>
                        {device.name} ({device.user})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Validity Period</label>
                  <select 
                    value={newCertificate.validityPeriod}
                    onChange={(e) => setNewCertificate({...newCertificate, validityPeriod: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="3">3 months</option>
                    <option value="6">6 months</option>
                    <option value="12">1 year</option>
                  </select>
                </div>
                <div className="flex space-x-4 pt-4">
                  <button
                    onClick={issueCertificate}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Issue Certificate
                  </button>
                  <button
                    onClick={() => setShowIssueModal(false)}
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

export default Certificates;
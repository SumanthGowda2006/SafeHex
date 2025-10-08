import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Mail, Lock, User, AlertCircle, Building, Plus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface LoginPageProps {
  userType?: 'admin' | 'employee';
}

function LoginPage({ userType: initialUserType }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [userType, setUserType] = useState<'admin' | 'employee'>(initialUserType || 'admin');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [employeeRoomId, setEmployeeRoomId] = useState('');
  const [employeeDeviceId, setEmployeeDeviceId] = useState('');
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [roomAction, setRoomAction] = useState<'create' | 'join'>('create');
  const [companyName, setCompanyName] = useState('');
  const [roomId, setRoomId] = useState('');
  
  const { login, loginEmployee, signup, signupEmployee, createRoom, joinRoom } = useAuth();
  const navigate = useNavigate();

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setName('');
    setDepartment('');
    setError('');
  };

  const toggleMode = () => {
    setIsSignup(!isSignup);
    resetForm();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation for signup
    if (isSignup) {
      if (!name.trim()) {
        setError('Please enter your full name');
        setLoading(false);
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters long');
        setLoading(false);
        return;
      }
    }

    try {
      let success = false;
      
      if (userType === 'employee') {
        if (isSignup) {
          success = await signupEmployee(email, password, name, department);
          if (success) {
            alert('Account created successfully! Please log in.');
            setIsSignup(false);
            resetForm();
          } else {
            setError('Signup failed. Email might already exist.');
          }
        } else {
          success = await loginEmployee(email, password);
          if (success) {
            navigate('/dashboard');
          } else {
            setError('Invalid credentials. Please try again.');
          }
        }
      } else {
        if (isSignup) {
          success = await signup(email, password, name, department);
          if (success) {
            alert('Admin account created successfully! Please set up your company room.');
            setShowRoomModal(true);
          } else {
            setError('Signup failed. Email might already exist.');
          }
        } else {
          success = await login(email, password);
          if (success) {
            setShowRoomModal(true);
          } else {
            setError('Invalid credentials. Please try again.');
          }
        }
      }
    } catch (err) {
      setError(isSignup ? 'Signup failed. Please try again.' : 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRoomAction = async () => {
    try {
      if (roomAction === 'create') {
        if (!companyName.trim()) {
          setError('Please enter a company name');
          return;
        }
        const newRoomId = await createRoom(companyName);
        alert(`Room created successfully! Room ID: ${newRoomId}`);
      } else {
        if (!roomId.trim()) {
          setError('Please enter a room ID');
          return;
        }
        const success = await joinRoom(roomId);
        if (!success) {
          setError('Invalid room ID');
          return;
        }
      }
      setShowRoomModal(false);
      navigate('/dashboard');
    } catch (err) {
      setError('Room operation failed');
    }
  };
  const fillDemoCredentials = (type: 'admin' | 'employee') => {
    if (type === 'admin') {
      setEmail('admin@safehex.com');
      setPassword('admin123');
      setUserType('admin');
    } else {
      setEmail('employee@company.com');
      setPassword('emp123');
      setUserType('employee');
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="flex justify-center">
              <Shield className="h-12 w-12 text-blue-600" />
            </div>
            <h2 className="mt-6 text-3xl font-bold text-gray-900">
              {isSignup ? 'Create SafeHex Account' : 'Sign in to SafeHex'}
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              {isSignup ? 'Join the SafeHex security platform' : 'Access your security monitoring dashboard'}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            {/* User Type Selection */}
            <div className="mb-6">
              <div className="flex rounded-lg bg-gray-100 p-1">
                <button
                  type="button"
                  onClick={() => setUserType('admin')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    userType === 'admin'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Administrator
                </button>
                <button
                  type="button"
                  onClick={() => setUserType('employee')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    userType === 'employee'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Employee
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-2">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                  <span className="text-red-700 text-sm">{error}</span>
                </div>
              )}

              {isSignup && (
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              {isSignup && (
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      id="confirmPassword"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Confirm your password"
                    />
                  </div>
                </div>
              )}

              {isSignup && (
                <div>
                  <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-2">
                    Department {userType === 'employee' ? '(Optional)' : ''}
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      id="department"
                      type="text"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={userType === 'admin' ? 'IT Security' : 'Your department (optional)'}
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <>
                    <User className="h-5 w-5" />
                    <span>{isSignup ? 'Create Account' : 'Sign In'}</span>
                  </>
                )}
              </button>
            </form>

            {/* Toggle between Login and Signup */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                {isSignup ? 'Already have an account?' : 'New to SafeHex?'}
              </p>
              <button
                type="button"
                onClick={toggleMode}
                className="mt-2 text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                {isSignup ? 'Sign in to existing account' : 'Create a new account'}
              </button>
            </div>

            {/* Demo Credentials */}
            {!isSignup && (
              <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-3">Demo Credentials:</p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => fillDemoCredentials('admin')}
                  className="w-full text-left px-3 py-2 text-sm bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                >
                  <strong>Admin:</strong> admin@safehex.com / admin123
                </button>
                <button
                  type="button"
                  onClick={() => fillDemoCredentials('employee')}
                  className="w-full text-left px-3 py-2 text-sm bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors"
                >
                  <strong>Employee:</strong> employee@company.com / emp123
                </button>
              </div>
            </div>
            )}
          </div>

          <div className="text-center">
            <button
              onClick={() => navigate('/')}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
      {/* Room Management Modal */}
      {showRoomModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Company Room Setup</h3>
              <p className="text-sm text-gray-600 mt-1">Create or join a company room</p>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <div className="flex rounded-lg bg-gray-100 p-1">
                  <button
                    type="button"
                    onClick={() => setRoomAction('create')}
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                      roomAction === 'create'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Create Room
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoomAction('join')}
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                      roomAction === 'join'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Join Room
                  </button>
                </div>
              </div>

              {roomAction === 'create' ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your company name"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Room ID
                  </label>
                  <input
                    type="text"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter room ID"
                  />
                </div>
              )}

              <div className="flex space-x-4 mt-6">
                <button
                  onClick={handleRoomAction}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                  {roomAction === 'create' ? <Plus className="h-4 w-4" /> : <Building className="h-4 w-4" />}
                  <span>{roomAction === 'create' ? 'Create Room' : 'Join Room'}</span>
                </button>
                <button
                  onClick={() => setShowRoomModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Skip
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default LoginPage;
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  role: 'admin' | 'employee';
  name: string;
  department?: string;
  deviceId?: string;
  roomId?: string;
  companyName?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  loginEmployee: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string, department?: string) => Promise<boolean>;
  signupEmployee: (email: string, password: string, name: string, department?: string) => Promise<boolean>;
  logout: () => void;
  createRoom: (companyName: string) => Promise<string>;
  joinRoom: (roomId: string) => Promise<boolean>;
  validateDeviceId: (deviceId: string, roomId: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock room storage
const rooms: { [key: string]: { companyName: string; adminId: string; members: string[] } } = {
  'demo-room-123': {
    companyName: 'Demo Company',
    adminId: '1',
    members: ['1', '2']
  }
};

// Mock user storage for signup
const users: { [key: string]: { id: string; email: string; password: string; name: string; role: 'admin' | 'employee'; department?: string } } = {
  'admin@safehex.com': {
    id: '1',
    email: 'admin@safehex.com',
    password: 'admin123',
    name: 'Security Manager',
    role: 'admin',
    department: 'IT Security'
  },
  'employee@company.com': {
    id: '2',
    email: 'employee@company.com',
    password: 'emp123',
    name: 'John Doe',
    role: 'employee',
    department: 'IT Department'
  }
};

// Mock devices storage
const devices: { [key: string]: { name: string; user: string; roomId: string } } = {
  'DEV-123456-ABCD': {
    name: 'DESKTOP-ABC123',
    user: 'John Doe',
    roomId: 'demo-room-123'
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication - in real app, this would call your API
    const userData = users[email];
    if (userData && userData.password === password && userData.role === 'admin') {
      setUser({
        id: userData.id,
        email: userData.email,
        role: userData.role,
        name: userData.name,
        department: userData.department,
        roomId: 'demo-room-123',
        companyName: 'Demo Company'
      });
      return true;
    }
    return false;
  };

  const loginEmployee = async (email: string, password: string): Promise<boolean> => {
    try {
      // Validate employee credentials
      const userData = users[email];
      if (userData && userData.password === password && userData.role === 'employee') {
        // Set employee user with default values
        const defaultDeviceId = 'DEV-123456-ABCD';
        const defaultRoomId = 'demo-room-123';
        const device = devices[defaultDeviceId];
        
        setUser({
          id: userData.id,
          email: userData.email,
          role: 'employee',
          name: userData.name,
          department: userData.department || 'IT Department',
          deviceId: defaultDeviceId,
          roomId: defaultRoomId,
          companyName: rooms[defaultRoomId]?.companyName || 'Demo Company'
        });
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Employee login error:', error);
      return false;
    }
  };

  const signup = async (email: string, password: string, name: string, department?: string): Promise<boolean> => {
    try {
      // Check if user already exists
      if (users[email]) {
        return false;
      }

      // Create new admin user
      const newUserId = `admin-${Date.now()}`;
      users[email] = {
        id: newUserId,
        email,
        password,
        name,
        role: 'admin',
        department
      };

      // Set user state
      setUser({
        id: newUserId,
        email,
        role: 'admin',
        name,
        department
      });

      return true;
    } catch (error) {
      console.error('Admin signup error:', error);
      return false;
    }
  };

  const signupEmployee = async (email: string, password: string, name: string, department?: string): Promise<boolean> => {
    try {
      // Check if user already exists
      if (users[email]) {
        return false;
      }

      // Create new employee user
      const newUserId = `emp-${Date.now()}`;
      const newDeviceId = `DEV-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
      
      users[email] = {
        id: newUserId,
        email,
        password,
        name,
        role: 'employee',
        department
      };

      // Add device for the new employee
      devices[newDeviceId] = {
        name: `DEVICE-${name.replace(/\s+/g, '').toUpperCase()}`,
        user: name,
        roomId: 'demo-room-123' // Default room for demo
      };

      return true;
    } catch (error) {
      console.error('Employee signup error:', error);
      return false;
    }
  };

  const createRoom = async (companyName: string): Promise<string> => {
    const roomId = `room-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    rooms[roomId] = {
      companyName,
      adminId: user?.id || '',
      members: [user?.id || '']
    };
    
    if (user) {
      setUser({
        ...user,
        roomId,
        companyName
      });
    }
    
    return roomId;
  };

  const joinRoom = async (roomId: string): Promise<boolean> => {
    // Check if room exists
    return !!rooms[roomId];
  };

  const validateDeviceId = async (deviceId: string, roomId: string): Promise<boolean> => {
    // Check if device exists and belongs to the room
    return devices[deviceId] && devices[deviceId].roomId === roomId;
  };
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      loginEmployee,
      signup,
      signupEmployee,
      logout,
      createRoom,
      joinRoom,
      validateDeviceId
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
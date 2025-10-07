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
    if (email === 'admin@safehex.com' && password === 'admin123') {
      setUser({
        id: '1',
        email: 'admin@safehex.com',
        role: 'admin',
        name: 'Security Manager',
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
      if (email === 'employee@company.com' && password === 'emp123') {
        // Set employee user with default values
        const defaultDeviceId = 'DEV-123456-ABCD';
        const defaultRoomId = 'demo-room-123';
        const device = devices[defaultDeviceId];
        
        setUser({
          id: '2',
          email: 'employee@company.com',
          role: 'employee',
          name: device?.user || 'John Doe',
          department: 'IT Department',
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
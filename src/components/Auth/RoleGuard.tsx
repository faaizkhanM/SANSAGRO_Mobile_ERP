import React, { createContext, useContext, useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { database } from '../../database';
import User from '../../database/models/User';
import { Q } from '@nozbe/watermelondb';

interface AuthContextType {
  currentUser: User | null;
  isWorker: boolean;
  isManager: boolean;
  isOwner: boolean;
  login: (pinHash: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  isWorker: false,
  isManager: false,
  isOwner: false,
  login: async () => false,
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulating initialization
    setIsLoading(false);
  }, []);

  const login = async (pinHash: string) => {
    // Pure local credential check via WatermelonDB
    const users = await database.collections.get<User>('users').query(
      Q.where('pin_hash', pinHash),
      Q.where('active', true)
    ).fetch();

    if (users.length > 0) {
      setCurrentUser(users[0]);
      return true;
    }
    return false;
  };

  const logout = () => setCurrentUser(null);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={{
      currentUser,
      isWorker: currentUser?.role === 'worker',
      isManager: currentUser?.role === 'manager',
      isOwner: currentUser?.role === 'owner',
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

interface RoleGuardProps {
  allowedRoles: ('worker' | 'manager' | 'owner')[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Contextual Wrapper that shields components completely locally if user fails role validation.
 */
export const RoleGuard: React.FC<RoleGuardProps> = ({ allowedRoles, children, fallback }) => {
  const { currentUser } = useAuth();

  if (!currentUser || !allowedRoles.includes(currentUser.role as any)) {
    return <>{fallback || null}</>;
  }

  return <>{children}</>;
};

/**
 * Specialized Layout: Clean, zero-financial interface customized for field workers.
 * Features large buttons, camera access, and task checklists.
 */
export const WorkerView: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <RoleGuard allowedRoles={['worker']}>
      <View className="flex-1 bg-white">
        {children}
      </View>
    </RoleGuard>
  );
};

/**
 * Specialized Layout: Data-rich, highly operational access customized for managers and owners.
 * Features kanban manipulation, dynamic discrepancy audits, and financial loggers.
 */
export const ManagerOwnerView: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <RoleGuard allowedRoles={['manager', 'owner']}>
      <View className="flex-1 bg-gray-50">
        {children}
      </View>
    </RoleGuard>
  );
};

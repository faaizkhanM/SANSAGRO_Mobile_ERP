import React from 'react';
import { View, Text } from 'react-native';
import { useAuth } from '../components/Auth/RoleGuard';
import { OwnerDashboard } from '../components/Dashboards/OwnerDashboard';
import { RoleGuard, ManagerOwnerView, WorkerView } from '../components/Auth/RoleGuard';
import { LoginScreen } from '../components/Auth/LoginScreen';
import { WorkerDashboard } from '../components/Dashboards/WorkerDashboard';

// Scaffolded Main Navigator serving as the primary layout router
export const MainAppNavigator = () => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <LoginScreen />;
  }

  return (
    <View style={{ flex: 1 }}>
      <ManagerOwnerView>
        <OwnerDashboard />
      </ManagerOwnerView>

      <WorkerView>
        <WorkerDashboard />
      </WorkerView>
    </View>
  );
};

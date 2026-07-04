import './global.css';
import React from 'react';
import DatabaseProvider from '@nozbe/watermelondb/react/DatabaseProvider';
import { database } from './src/database';
import { MainAppNavigator } from './src/navigation/MainAppNavigator';
import { AuthProvider } from './src/components/Auth/RoleGuard';

const App = () => {
  return (
    <DatabaseProvider database={database}>
      <AuthProvider>
        <MainAppNavigator />
      </AuthProvider>
    </DatabaseProvider>
  );
};

export default App;

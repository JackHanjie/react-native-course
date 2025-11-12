import React, { createContext, useCallback, useContext, useState } from 'react';
import { StyleSheet } from 'react-native';

const AuthContext = createContext({});

const AuthProvider = ({children}:any) => {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [user, setUser] = useState<{ id: string; name: string; email: string } | null>({
    id: '',
    name: '',
    email: ''
  });

  const [loading, setLoading] = useState(false);

  const login = useCallback(async ({name,password}:any) => {
    setLoading(true);
    try {
      // 模拟 API 调用
      const response = { id: '1', name, email: password };
      setUser(response);
      setIsAuthenticated(true);
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, [])
  return (
    <AuthContext.Provider value={{ user, login, logout,isAuthenticated, loading }}>  
      {children}
    </AuthContext.Provider>
  )
}

const useAuths = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuths must be used within an AuthProvider');
  }
  return {...context};
}

export { AuthProvider, useAuths };

const styles = StyleSheet.create({})
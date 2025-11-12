import Dialog from '@/components/Dialog';
import { useAuths } from '@/hooks/useAuths';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';

const auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { user, login } = useAuths() as any;

  const [isShow, setIsShow] = useState(false);
  const hideDialog = () => setIsShow(false);

  const router = useRouter();

  useEffect(() => {
    console.log(user)
  }, [user]);

  const handleLogin = async () => {
    if (!email || !password) {
      setIsShow(!isShow);
      console.warn('Please enter both email and password');
      return;
    }
    try {
      await login({ name: email, password });
      router.push('/(tabs)');
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={
        Platform.OS === 'ios' ? 'padding' : 'height'
      }
      style={{ flex: 1, backgroundColor:'#fff', padding: 20 }}
    >
      <View style={styles.container}>
        <Text style={styles.text} variant='headlineMedium'>Welcome Back</Text>
        <TextInput
          label="Email"
          value={email}
          mode="outlined"
          autoCapitalize="none"
          keyboardType="email-address"
          returnKeyType="done"
          onSubmitEditing={() => {}}
          autoFocus
          placeholder="Enter your email"
          onBlur={() => {}}
          onChangeText={ (email) => setEmail(email)}
        />
        <TextInput
          label="Password"
          value={password}
          mode="outlined"
          autoCapitalize="none"
          secureTextEntry
          returnKeyType="done"
          onSubmitEditing={() => console.log('password submitted:', password)}
          autoFocus
          placeholder="Enter your password"
          onBlur={() => console.log('password input blurred')}
          onChangeText={ (password) => setPassword(password)}
        />

        <Button style={styles.button} mode="contained" onPress={() => handleLogin()}>
          Sign Up
        </Button>

        <Button mode="text" onPress={() => console.log('Navigating to Sign In')}>
          Already have an account? Sign In
        </Button>


      </View>

     <Dialog show={isShow} hideDialog={hideDialog}/>
    </KeyboardAvoidingView>
    
  )
}

export default auth

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },
  button: {
    paddingVertical: 5,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
})
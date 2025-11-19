import { Stack } from 'expo-router';
import '../global.css';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="landing" options={{ headerShown: false }} />
      <Stack.Screen 
        name="login" 
        options={{ 
          title: 'Iniciar Sesión',
          headerShown: true,
        }} 
      />
      <Stack.Screen 
        name="register" 
        options={{ 
          title: 'Registrarse',
          headerShown: true,
        }} 
      />
      <Stack.Screen 
        name="register-tournament" 
        options={{ 
          title: 'Registrar Torneo',
          headerShown: true,
        }} 
      />
    </Stack>
  );
}

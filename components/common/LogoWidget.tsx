import { View, Text, Image, StyleSheet } from 'react-native';
import { AppColors } from '@/constants/appColors';

interface LogoWidgetProps {
  width?: number;
  height?: number;
}

export function LogoWidget({ width = 82, height = 42 }: LogoWidgetProps) {
  // Si tienes una imagen de logo, puedes usar Image en lugar de Text
  // Por ahora usamos texto como placeholder
  return (
    <View style={[styles.container, { width, height }]}>
      <Text style={styles.logoText}>Liga+</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: AppColors.primaryDark,
  },
});


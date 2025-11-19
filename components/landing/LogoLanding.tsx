import { View, Text, StyleSheet } from 'react-native';
import { AppColors } from '@/constants/appColors';

export function LogoLanding() {
  return (
    <View style={styles.container}>
      <Text style={styles.logoText}>LIGA+</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingLeft: 20,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: AppColors.white,
    letterSpacing: 2,
  },
});


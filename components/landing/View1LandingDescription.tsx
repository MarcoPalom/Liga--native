import { View, Text, StyleSheet } from 'react-native';
import { AppColors } from '@/constants/appColors';

export function View1LandingDescription() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Gestiona tus Ligas Deportivas
      </Text>
      <View style={styles.spacer} />
      <Text style={styles.description}>
        La plataforma más completa para organizar, gestionar y seguir torneos deportivos. Conecta equipos, programa partidos y mantén a todos informados.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  title: {
    color: AppColors.iconsColor,
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  spacer: {
    height: 16,
  },
  description: {
    color: AppColors.white,
    fontSize: 18,
    lineHeight: 27, // fontSize * 1.5 = 18 * 1.5 = 27
    textAlign: 'center',
  },
});


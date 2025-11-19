import { View, Text, StyleSheet } from 'react-native';
import { AppColors } from '@/constants/appColors';

export default function RegisterTournamentPage() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registrar Torneo</Text>
      <Text style={styles.subtitle}>Pantalla en desarrollo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.background,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: AppColors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: AppColors.textSecondary,
  },
});


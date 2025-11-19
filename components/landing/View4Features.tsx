import { View, Text, StyleSheet } from 'react-native';
import { AppColors } from '@/constants/appColors';
import { Ionicons } from '@expo/vector-icons';

const features = [
  { icon: 'trophy' as const, title: 'Gestión Completa', description: 'Administra torneos, equipos y partidos desde un solo lugar' },
  { icon: 'calendar' as const, title: 'Calendario Inteligente', description: 'Organiza fechas y horarios automáticamente' },
  { icon: 'stats-chart' as const, title: 'Estadísticas en Tiempo Real', description: 'Sigue el rendimiento de equipos y jugadores' },
  { icon: 'people' as const, title: 'Comunidad Activa', description: 'Conecta con otros organizadores y participantes' },
];

export function View4Features() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Características Principales</Text>
      <View style={styles.featuresContainer}>
        {features.map((feature, index) => (
          <View key={index} style={styles.featureCard}>
            <Ionicons name={feature.icon} size={48} color={AppColors.primary} />
            <Text style={styles.featureTitle}>{feature.title}</Text>
            <Text style={styles.featureDescription}>{feature.description}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: AppColors.text,
    marginBottom: 40,
    textAlign: 'center',
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '48%',
    backgroundColor: AppColors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: AppColors.text,
    marginTop: 12,
    marginBottom: 8,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 14,
    color: AppColors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});


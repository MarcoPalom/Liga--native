import { View, Text, StyleSheet } from 'react-native';
import { AppColors } from '@/constants/appColors';
import { Ionicons } from '@expo/vector-icons';

const additionalFeatures = [
  { icon: 'shield-checkmark' as const, title: 'Seguro y Confiable', description: 'Tus datos están protegidos' },
  { icon: 'phone-portrait' as const, title: 'Multiplataforma', description: 'Accede desde cualquier dispositivo' },
  { icon: 'headset' as const, title: 'Soporte 24/7', description: 'Estamos aquí para ayudarte' },
  { icon: 'sync' as const, title: 'Sincronización en Tiempo Real', description: 'Actualizaciones instantáneas' },
];

export function View6Features() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Más Características</Text>
      <View style={styles.featuresContainer}>
        {additionalFeatures.map((feature, index) => (
          <View key={index} style={styles.featureCard}>
            <Ionicons name={feature.icon} size={40} color={AppColors.primary} />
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
    backgroundColor: AppColors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AppColors.surface,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.text,
    marginTop: 12,
    marginBottom: 8,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 12,
    color: AppColors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
});


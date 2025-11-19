import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors } from '@/constants/appColors';

const { width } = Dimensions.get('window');

export function View5MatchesCommunity() {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[AppColors.primary, '#005E45']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.overlay}>
          <Text style={styles.title}>Partidos y Comunidad</Text>
          <Text style={styles.description}>
            Únete a nuestra comunidad activa de organizadores y participantes.
            Sigue partidos en vivo, comparte resultados y conecta con otros amantes del deporte.
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: width,
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: 40,
    borderRadius: 16,
    marginHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: AppColors.white,
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: AppColors.white,
    textAlign: 'center',
    lineHeight: 24,
  },
});


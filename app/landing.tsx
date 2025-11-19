import { View, ActivityIndicator, Modal, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useLandingController } from '@/hooks/useLandingController';
import { LandingHeader } from '@/components/landing/LandingHeader';
import { LandingContent } from '@/components/landing/LandingContent';
import { Footer } from '@/components/landing/Footer';
import { Sport } from '@/types/sport';
import { AppColors } from '@/constants/appColors';

const sampleSports: Sport[] = [
  {
    name: 'Fútbol',
    icon: 'soccer',
    tournaments: 12,
    teams: 48,
    nextDate: '15/12/2025',
  },
  {
    name: 'Fútbol Americano',
    icon: 'football',
    tournaments: 8,
    teams: 32,
    nextDate: '20/12/2025',
  },
  {
    name: 'Basketball',
    icon: 'basketball',
    tournaments: 10,
    teams: 40,
    nextDate: '18/12/2025',
  },
  {
    name: 'Baseball',
    icon: 'baseball',
    tournaments: 6,
    teams: 24,
    nextDate: '22/12/2025',
  },
];

export default function LandingPage() {
  const controller = useLandingController();

  const handleViewTournaments = () => {
    // TODO: Implement navigation to tournaments page
    Alert.alert('Navegando a torneos...', '', [
      { text: 'OK', style: 'default' },
    ]);
  };

  return (
    <View style={styles.container}>
      <LandingHeader
        onLoginPressed={controller.navigateToLogin}
        onRegisterPressed={controller.navigateToRegister}
      />
      
      <LandingContent
        onRegisterTournamentPressed={controller.navigateToRegisterTournament}
        onLoginPressed={controller.navigateToLogin}
        onViewTournaments={handleViewTournaments}
        stats={controller.stats}
        sports={sampleSports}
      />
      
      <Footer />

      {/* Loading Overlay */}
      {controller.isLoading && (
        <Modal transparent visible={controller.isLoading}>
          <View style={styles.overlay}>
            <ActivityIndicator size="large" color={AppColors.white} />
          </View>
        </Modal>
      )}

      {/* Error Message */}
      {controller.errorMessage && (
        <View style={styles.errorContainer}>
          <View style={styles.errorContent}>
            <Text style={styles.errorIcon}>⚠️</Text>
            <Text style={styles.errorText}>{controller.errorMessage}</Text>
            <TouchableOpacity onPress={controller.clearError}>
              <Text style={styles.errorClose}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    position: 'absolute',
    top: 100,
    left: 20,
    right: 20,
    zIndex: 1000,
  },
  errorContent: {
    backgroundColor: AppColors.error,
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  errorIcon: {
    fontSize: 20,
  },
  errorText: {
    flex: 1,
    color: AppColors.white,
    fontSize: 14,
  },
  errorClose: {
    color: AppColors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
});


import { View, Text, StyleSheet } from 'react-native';
import { AppColors } from '@/constants/appColors';
import { LandingButton } from '@/components/common/LandingButton';

interface View7TournamentCTAProps {
  onRegisterTournament: () => void;
  onLogin: () => void;
}

export function View7TournamentCTA({ onRegisterTournament, onLogin }: View7TournamentCTAProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>¿Listo para Comenzar?</Text>
      <Text style={styles.subtitle}>
        Únete a miles de organizadores que ya están usando Liga+ para gestionar sus torneos
      </Text>
      <View style={styles.buttonsContainer}>
        <LandingButton
          text="Registrar Mi Torneo"
          onPressed={onRegisterTournament}
          backgroundColor={AppColors.primary}
          textColor={AppColors.white}
          fontSize={18}
          height={56}
        />
        <View style={styles.spacer} />
        <LandingButton
          text="Iniciar Sesión"
          onPressed={onLogin}
          backgroundColor={AppColors.transparent}
          textColor={AppColors.primary}
          fontSize={18}
          height={56}
          borderColor={AppColors.primary}
          borderWidth={2}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.surface,
    padding: 40,
    alignItems: 'center',
    minHeight: 400,
    justifyContent: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: AppColors.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: AppColors.textSecondary,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 26,
    paddingHorizontal: 20,
  },
  buttonsContainer: {
    width: '100%',
    paddingHorizontal: 20,
  },
  spacer: {
    height: 16,
  },
});


import { View, StyleSheet } from 'react-native';
import { LandingButton } from '@/components/common/LandingButton';
import { AppColors } from '@/constants/appColors';

interface View1LandingButtonsProps {
  onRegisterTournamentPressed: () => void;
  onLoginPressed: () => void;
}

export function View1LandingButtons({
  onRegisterTournamentPressed,
  onLoginPressed,
}: View1LandingButtonsProps) {
  return (
    <View style={styles.container}>
      <LandingButton
        text="Registrar Torneo"
        onPressed={onRegisterTournamentPressed}
        backgroundColor={AppColors.primary}
        textColor={AppColors.white}
        width={360}
        height={60}
        icon="create-outline"
        iconColor={AppColors.iconsColor}
        iconSize={40}
        fontSize={26}
        textStyle={{ fontSize: 26, fontWeight: 'bold' }}
      />
      <View style={styles.spacer} />
      <LandingButton
        text="Iniciar Sesión"
        onPressed={onLoginPressed}
        backgroundColor={AppColors.transparent}
        textColor={AppColors.white}
        width={360}
        height={60}
        icon="person-outline"
        iconColor={AppColors.iconsColor}
        iconSize={40}
        borderColor={AppColors.iconsColor}
        borderWidth={2}
        textStyle={{ fontSize: 26, fontWeight: 'bold' }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  spacer: {
    height: 20,
  },
});


import { View, StyleSheet } from 'react-native';
import { AppColors } from '@/constants/appColors';
import { LogoWidget } from '@/components/common/LogoWidget';
import { LandingButton } from '@/components/common/LandingButton';

interface LandingHeaderProps {
  onLoginPressed: () => void;
  onRegisterPressed: () => void;
}

export function LandingHeader({ onLoginPressed, onRegisterPressed }: LandingHeaderProps) {
  return (
    <View>
      <View style={styles.container}>
        <LogoWidget width={82} height={42} />
        <View style={styles.buttonsContainer}>
          <View style={styles.buttonWrapper}>
            <LandingButton
              text="Iniciar Sesión"
              fontSize={12}
              onPressed={onLoginPressed}
              backgroundColor={AppColors.primaryDark}
              textColor={AppColors.white}
              height={36}
            />
          </View>
          <View style={styles.buttonSpacer} />
          <View style={styles.buttonWrapper}>
            <LandingButton
              text="Regístrate"
              onPressed={onRegisterPressed}
              backgroundColor={AppColors.white}
              textColor={AppColors.primaryDark}
              height={36}
            />
          </View>
        </View>
      </View>
      <View style={styles.divider} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 34,
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  buttonWrapper: {
    flexShrink: 1,
  },
  buttonSpacer: {
    width: 8,
  },
  divider: {
    height: 1,
    backgroundColor: AppColors.primaryDark,
    marginHorizontal: 22,
  },
});


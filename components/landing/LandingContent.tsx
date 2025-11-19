import { View, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sport, LandingStats } from '@/types/sport';
import { AppColors } from '@/constants/appColors';
import { LogoLanding } from './LogoLanding';
import { View1LandingButtons } from './View1LandingButtons';
import { View1LandingDescription } from './View1LandingDescription';
import { View2LandingStats } from './View2LandingStats';
import { View3SportsList } from './View3SportsList';
import { View4Features } from './View4Features';
import { View5MatchesCommunity } from './View5MatchesCommunity';
import { View6Features } from './View6Features';
import { View7TournamentCTA } from './View7TournamentCTA';

interface LandingContentProps {
  onRegisterTournamentPressed: () => void;
  onLoginPressed: () => void;
  onViewTournaments: () => void;
  stats?: LandingStats;
  sports?: Sport[];
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export function LandingContent({
  onRegisterTournamentPressed,
  onLoginPressed,
  onViewTournaments,
  stats,
  sports,
}: LandingContentProps) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Primera vista con gradiente */}
      <View style={[styles.fullScreenSection, { height: SCREEN_HEIGHT }]}>
        <LinearGradient
          colors={[AppColors.primary, '#005E45']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.gradient}
        >
          <View style={styles.logoContainer}>
            <LogoLanding />
          </View>
          <View style={styles.view1Content}>
            <View style={styles.view1Spacer} />
            <View1LandingButtons
              onRegisterTournamentPressed={onRegisterTournamentPressed}
              onLoginPressed={onLoginPressed}
            />
            <View style={styles.view1Spacer2} />
            <View1LandingDescription />
            <View style={styles.view1Spacer3} />
          </View>
        </LinearGradient>
      </View>

      {/* Segunda vista con fondo blanco - Stats */}
      {stats && (
        <View style={[styles.fullScreenSection, { height: SCREEN_HEIGHT }]}>
          <View style={styles.whiteSection}>
            <View2LandingStats stats={stats} />
          </View>
        </View>
      )}

      {/* Tercera vista con fondo gris claro - Sports */}
      {sports && (
        <View style={[styles.fullScreenSection, { height: SCREEN_HEIGHT }]}>
          <View style={styles.graySection}>
            <View3SportsList sports={sports} onViewTournaments={onViewTournaments} />
          </View>
        </View>
      )}

      {/* Cuarta vista - Features */}
      <View style={[styles.fullScreenSection, { height: SCREEN_HEIGHT }]}>
        <View style={styles.whiteSection}>
          <View4Features />
        </View>
      </View>

      {/* Quinta vista - Matches and Community */}
      <View style={[styles.fullScreenSection, { height: SCREEN_HEIGHT }]}>
        <View5MatchesCommunity />
      </View>

      {/* Sexta vista - Additional Features */}
      <View style={[styles.fullScreenSection, { height: SCREEN_HEIGHT }]}>
        <View style={styles.whiteSection}>
          <View6Features />
        </View>
      </View>

      {/* Séptima vista - CTA */}
      <View7TournamentCTA
        onRegisterTournament={onRegisterTournamentPressed}
        onLogin={onLoginPressed}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fullScreenSection: {
    width: '100%',
  },
  gradient: {
    flex: 1,
  },
  logoContainer: {
    position: 'absolute',
    top: 50,
    left: 50,
    right: 0,
  },
  view1Content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 250, // Espacio para el logo
  },
  view1Spacer: {
    height: 60,
  },
  view1Spacer2: {
    height: 220,
  },
  view1Spacer3: {
    height: 60,
  },
  whiteSection: {
    flex: 1,
    backgroundColor: AppColors.white,
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  graySection: {
    flex: 1,
    backgroundColor: AppColors.surface,
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
});


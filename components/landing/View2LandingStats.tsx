import { View, StyleSheet } from 'react-native';
import { LandingStats } from '@/types/sport';
import { View2LandingStatsCard } from './View2LandingStatsCard';

interface View2LandingStatsProps {
  stats: LandingStats;
}

export function View2LandingStats({ stats }: View2LandingStatsProps) {
  return (
    <View style={styles.container}>
      <View2LandingStatsCard
        icon="trophy"
        number={stats.activeTournaments.toString()}
        label="Torneos Activos"
      />
      <View style={styles.spacer} />
      <View2LandingStatsCard
        icon="people"
        number={stats.registeredTeams.toString()}
        label="Equipos Registrados"
      />
      <View style={styles.spacer} />
      <View2LandingStatsCard
        icon="calendar"
        number={stats.scheduledMatches.toString()}
        label="Partidos Programados"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-evenly',
  },
  spacer: {
    height: 16,
  },
});


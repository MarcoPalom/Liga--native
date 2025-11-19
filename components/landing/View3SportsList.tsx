import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Sport } from '@/types/sport';
import { AppColors } from '@/constants/appColors';
import { LandingButton } from '@/components/common/LandingButton';

interface View3SportsListProps {
  sports: Sport[];
  onViewTournaments: () => void;
}

export function View3SportsList({ sports, onViewTournaments }: View3SportsListProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Deportes Disponibles</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {sports.map((sport, index) => (
          <View key={index} style={styles.sportCard}>
            <Text style={styles.sportIcon}>{getSportIcon(sport.icon)}</Text>
            <Text style={styles.sportName}>{sport.name}</Text>
            <Text style={styles.sportStats}>
              {sport.tournaments} torneos
            </Text>
            <Text style={styles.sportStats}>
              {sport.teams} equipos
            </Text>
            <Text style={styles.sportDate}>Próximo: {sport.nextDate}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.buttonContainer}>
        <LandingButton
          text="Ver Todos los Torneos"
          onPressed={onViewTournaments}
          backgroundColor={AppColors.primary}
          textColor={AppColors.white}
          fontSize={16}
          height={50}
        />
      </View>
    </View>
  );
}

function getSportIcon(icon: string): string {
  const icons: Record<string, string> = {
    soccer: '⚽',
    football: '🏈',
    basketball: '🏀',
    baseball: '⚾',
  };
  return icons[icon] || '🏆';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: AppColors.text,
    marginBottom: 30,
    textAlign: 'center',
  },
  scrollContent: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  sportCard: {
    backgroundColor: AppColors.white,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 10,
    width: 200,
    alignItems: 'center',
    shadowColor: AppColors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sportIcon: {
    fontSize: 64,
    marginBottom: 12,
  },
  sportName: {
    fontSize: 20,
    fontWeight: '600',
    color: AppColors.text,
    marginBottom: 8,
  },
  sportStats: {
    fontSize: 14,
    color: AppColors.textSecondary,
    marginBottom: 4,
  },
  sportDate: {
    fontSize: 14,
    color: AppColors.primary,
    fontWeight: '500',
    marginTop: 8,
  },
  buttonContainer: {
    paddingTop: 20,
    paddingHorizontal: 20,
  },
});


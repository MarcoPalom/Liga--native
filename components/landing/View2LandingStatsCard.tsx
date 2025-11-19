import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/constants/appColors';

interface View2LandingStatsCardProps {
  icon: keyof typeof Ionicons.glyphMap | string;
  number: string;
  label: string;
}

export function View2LandingStatsCard({ icon, number, label }: View2LandingStatsCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Ionicons 
            name={icon as keyof typeof Ionicons.glyphMap} 
            size={72} 
            color={AppColors.white} 
          />
          <View style={styles.spacer} />
          <View style={styles.divider} />
          <View style={styles.spacer} />
          <Text style={styles.number}>{number}</Text>
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 320,
    height: 160,
    padding: 6,
    backgroundColor: AppColors.primary,
    borderRadius: 16,
    shadowColor: AppColors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  content: {
    flex: 1,
    justifyContent: 'space-evenly',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  spacer: {
    width: 10,
  },
  divider: {
    width: 2,
    height: 80,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  number: {
    color: AppColors.white,
    fontSize: 68,
    fontWeight: 'bold',
  },
  label: {
    color: AppColors.iconsColor,
    fontSize: 30,
    fontWeight: '500',
    textAlign: 'center',
  },
});


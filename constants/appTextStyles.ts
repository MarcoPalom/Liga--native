import { TextStyle } from 'react-native';
import { AppColors } from './appColors';

export const AppTextStyles = {
  footer: {
    fontSize: 12,
    fontWeight: '400' as const,
    color: AppColors.white,
    textAlign: 'center' as const,
  } as TextStyle,
  // Puedes agregar más estilos aquí según necesites
};


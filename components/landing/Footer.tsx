import { View, Text, StyleSheet, ImageBackground, ImageSourcePropType } from 'react-native';
import { AppTextStyles } from '@/constants/appTextStyles';
import { AppColors } from '@/constants/appColors';

// Intentar cargar la imagen de fondo, si no existe usaremos un color de fondo
let grassTexture: ImageSourcePropType | null = null;
try {
  // Si tienes la imagen en assets/images/backgrounds/grass_texture.png
  // grassTexture = require('@/assets/images/backgrounds/grass_texture.png');
} catch {
  // Si la imagen no existe, usaremos un color de fondo
  grassTexture = null;
}

export function Footer() {
  const footerContent = (
    <View style={styles.content}>
      <Text style={AppTextStyles.footer}>
        © 2025 | LIGA+ | Todos los Derechos Reservados
      </Text>
    </View>
  );

  // Si tenemos la imagen de fondo, usamos ImageBackground
  if (grassTexture) {
    return (
      <ImageBackground
        source={grassTexture}
        style={styles.container}
        resizeMode="cover"
      >
        {footerContent}
      </ImageBackground>
    );
  }

  // Si no hay imagen, usamos un color de fondo similar a la textura de césped
  return (
    <View style={[styles.container, styles.fallbackBackground]}>
      {footerContent}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackBackground: {
    backgroundColor: '#2d5016', // Color verde oscuro similar a césped
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});


import { TouchableOpacity, Text, View, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface LandingButtonProps {
  onPressed?: () => void;
  text: string;
  backgroundColor: string;
  textColor: string;
  width?: number | string;
  height?: number;
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  fontSize?: number;
  textStyle?: TextStyle;
  borderColor?: string;
  borderWidth?: number;
  iconSize?: number;
}

export function LandingButton({
  onPressed,
  text,
  backgroundColor,
  textColor,
  width,
  height,
  icon,
  iconColor,
  fontSize = 16,
  textStyle,
  borderColor,
  borderWidth = 0,
  iconSize = 20,
}: LandingButtonProps) {
  const buttonStyle: ViewStyle = {
    backgroundColor,
    height,
    width: width === undefined ? undefined : width,
    borderColor: borderColor || 'transparent',
    borderWidth: borderWidth || 0,
    borderRadius: height ? height / 2 : 20, // StadiumBorder - bordes completamente redondeados
    paddingHorizontal: 16,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  };

  const defaultTextStyle: TextStyle = {
    fontSize,
    fontWeight: '600',
    color: textColor,
    textAlign: 'center',
  };

  const finalTextStyle = textStyle ? { ...defaultTextStyle, ...textStyle } : defaultTextStyle;

  return (
    <TouchableOpacity
      style={[styles.button, buttonStyle]}
      onPress={onPressed}
      activeOpacity={0.7}
      disabled={!onPressed}
    >
      {icon && (
        <>
          <Ionicons
            name={icon}
            size={iconSize}
            color={iconColor || textColor}
          />
          <View style={styles.iconSpacer} />
        </>
      )}
      <Text
        style={[finalTextStyle, styles.text]}
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: 100,
  },
  iconSpacer: {
    width: 8,
  },
  text: {
    flexShrink: 1,
  },
});


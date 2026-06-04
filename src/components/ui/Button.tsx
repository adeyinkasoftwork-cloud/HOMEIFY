import { Pressable, StyleSheet, Text, type PressableProps, type ViewStyle } from 'react-native';

import { useTheme } from '@/core/theme/ThemeContext';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends PressableProps {
  title: string;
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  title,
  variant = 'primary',
  size = 'md',
  fullWidth,
  icon,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const { colors, radius, shadows } = useTheme();

  const bg =
    variant === 'primary'
      ? colors.primary
      : variant === 'secondary'
        ? colors.secondary
        : variant === 'danger'
          ? colors.error
          : 'transparent';

  const textColor =
    variant === 'primary' || variant === 'danger'
      ? colors.textInverse
      : variant === 'secondary'
        ? colors.primary
        : variant === 'outline' || variant === 'ghost'
          ? colors.primary
          : colors.text;

  const paddingV = size === 'sm' ? 10 : size === 'lg' ? 16 : 14;
  const paddingH = size === 'sm' ? 16 : size === 'lg' ? 28 : 24;
  const fontSize = size === 'sm' ? 14 : size === 'lg' ? 17 : 15;

  return (
    <Pressable
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: variant === 'outline' ? colors.surface : bg,
          borderColor: variant === 'outline' ? colors.primary : 'transparent',
          borderWidth: variant === 'outline' ? 1.5 : 0,
          borderRadius: radius.pill,
          paddingVertical: paddingV,
          paddingHorizontal: paddingH,
          opacity: disabled ? 0.5 : pressed ? 0.88 : 1,
          alignSelf: fullWidth ? 'stretch' : 'auto',
        },
        variant === 'primary' && shadows.sm,
        style as ViewStyle,
      ]}
      {...props}>
      {icon}
      <Text
        style={[
          styles.text,
          {
            color: textColor,
            fontSize,
            marginLeft: icon ? 8 : 0,
          },
        ]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: 'Inter_600SemiBold',
    fontWeight: '600',
  },
});

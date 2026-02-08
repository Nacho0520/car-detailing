import { useColorScheme as useRNColorScheme } from 'react-native';
import { useThemeOptional } from '@/contexts/ThemeContext';

export function useColorScheme() {
  const themeContext = useThemeOptional();
  const system = useRNColorScheme();
  if (themeContext?.resolvedTheme) return themeContext.resolvedTheme;
  return system ?? 'light';
}

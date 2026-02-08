import { useThemeOptional } from '@/contexts/ThemeContext';

export function useColorScheme() {
  const themeContext = useThemeOptional();
  if (themeContext?.resolvedTheme) return themeContext.resolvedTheme;
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark' as const;
  }
  return 'light' as const;
}

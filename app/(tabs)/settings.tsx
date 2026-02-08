import { Text, View, Pressable, ScrollView, Switch } from 'react-native';
import { Link } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useTheme } from '@/contexts/ThemeContext';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';

export default function SettingsScreen() {
  const { theme, toggleTheme, setTheme } = useTheme();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <ScrollView
      className="flex-1 bg-slate-50 dark:bg-slate-900"
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
    >
      <View className="mb-2 flex-row items-center gap-2">
        <FontAwesome name="cog" size={24} color="#d97706" />
        <Text className="text-2xl font-bold text-slate-800 dark:text-white">
          Ajustes
        </Text>
      </View>
      <Text className="text-slate-600 dark:text-slate-300 mb-6">
        Apariencia y preferencias.
      </Text>

      <View className="gap-4">
        <View className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <View className="flex-row items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-700">
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 items-center justify-center">
                <FontAwesome name="moon-o" size={18} color={colors.tint} />
              </View>
              <View>
                <Text className="text-slate-800 dark:text-white font-medium">
                  Tema oscuro
                </Text>
                <Text className="text-slate-500 dark:text-slate-400 text-sm">
                  Usar modo oscuro
                </Text>
              </View>
            </View>
            <Switch
              value={theme === 'dark'}
              onValueChange={() => toggleTheme()}
              trackColor={{ false: '#cbd5e1', true: '#b45309' }}
              thumbColor="#fff"
            />
          </View>
          <View className="flex-row px-5 py-3 gap-2">
            <Pressable
              onPress={() => setTheme('light')}
              className={`flex-1 py-2 rounded-lg ${theme === 'light' ? 'bg-amber-500' : 'bg-slate-100 dark:bg-slate-700'}`}
            >
              <Text
                className={`text-center font-medium ${theme === 'light' ? 'text-white' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Claro
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setTheme('dark')}
              className={`flex-1 py-2 rounded-lg ${theme === 'dark' ? 'bg-amber-500' : 'bg-slate-100 dark:bg-slate-700'}`}
            >
              <Text
                className={`text-center font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Oscuro
              </Text>
            </Pressable>
          </View>
        </View>

        <Link href="/modal" asChild>
          <Pressable className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 flex-row items-center gap-4 active:opacity-80">
            <View className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 items-center justify-center">
              <FontAwesome name="info-circle" size={18} color={colors.tint} />
            </View>
            <View className="flex-1">
              <Text className="text-slate-800 dark:text-white font-medium">
                Sobre la app
              </Text>
              <Text className="text-slate-500 dark:text-slate-400 text-sm">
                Versión y información
              </Text>
            </View>
            <FontAwesome name="chevron-right" size={14} color="#94a3b8" />
          </Pressable>
        </Link>
      </View>
    </ScrollView>
  );
}

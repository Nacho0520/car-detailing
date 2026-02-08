import { Linking, Text, View, Pressable, ScrollView } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function ContactScreen() {
  const openPhone = () => Linking.openURL('tel:+34600000000');
  const openEmail = () => Linking.openURL('mailto:hola@cardetailing.com');
  const openMaps = () =>
    Linking.openURL('https://www.google.com/maps/search/auto+detailing');

  return (
    <ScrollView
      className="flex-1 bg-slate-50 dark:bg-slate-900"
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
    >
      <View className="mb-2 flex-row items-center gap-2">
        <FontAwesome name="envelope" size={24} color="#d97706" />
        <Text className="text-2xl font-bold text-slate-800 dark:text-white">
          Contacto
        </Text>
      </View>
      <Text className="text-slate-600 dark:text-slate-300 mb-6">
        Escríbenos o llámanos cuando quieras.
      </Text>

      <View className="gap-4">
        <Pressable
          onPress={openPhone}
          className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 flex-row items-center gap-4 active:opacity-80"
        >
          <View className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 items-center justify-center">
            <FontAwesome name="phone" size={22} color="#d97706" />
          </View>
          <View className="flex-1">
            <Text className="text-slate-500 dark:text-slate-400 text-sm">Teléfono</Text>
            <Text className="text-slate-800 dark:text-white font-semibold text-lg">
              +34 600 00 00 00
            </Text>
          </View>
          <FontAwesome name="chevron-right" size={14} color="#94a3b8" />
        </Pressable>

        <Pressable
          onPress={openEmail}
          className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 flex-row items-center gap-4 active:opacity-80"
        >
          <View className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 items-center justify-center">
            <FontAwesome name="envelope" size={22} color="#d97706" />
          </View>
          <View className="flex-1">
            <Text className="text-slate-500 dark:text-slate-400 text-sm">Email</Text>
            <Text className="text-slate-800 dark:text-white font-semibold">
              hola@cardetailing.com
            </Text>
          </View>
          <FontAwesome name="chevron-right" size={14} color="#94a3b8" />
        </Pressable>

        <View className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700">
          <View className="flex-row items-center gap-2 mb-3">
            <FontAwesome name="clock-o" size={18} color="#d97706" />
            <Text className="text-slate-800 dark:text-white font-semibold">Horario</Text>
          </View>
          <Text className="text-slate-600 dark:text-slate-300">
            Lunes – Viernes: 9:00 – 20:00{'\n'}
            Sábados: 10:00 – 14:00
          </Text>
        </View>

        <Pressable
          onPress={openMaps}
          className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 flex-row items-center gap-4 active:opacity-80"
        >
          <View className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 items-center justify-center">
            <FontAwesome name="map-marker" size={22} color="#d97706" />
          </View>
          <View className="flex-1">
            <Text className="text-slate-500 dark:text-slate-400 text-sm">Dirección</Text>
            <Text className="text-slate-800 dark:text-white font-semibold">
              Ver en mapa
            </Text>
          </View>
          <FontAwesome name="chevron-right" size={14} color="#94a3b8" />
        </Pressable>
      </View>
    </ScrollView>
  );
}

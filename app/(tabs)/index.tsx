import { Link } from 'expo-router';
import { Text, View, Pressable, ScrollView } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function HomeScreen() {
  return (
    <ScrollView
      className="flex-1 bg-slate-50 dark:bg-slate-900"
      contentContainerStyle={{ paddingBottom: 32 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero */}
      <View className="bg-amber-50 dark:bg-slate-800/80 px-6 pt-8 pb-10 rounded-b-3xl border-b border-slate-200/50 dark:border-slate-700/50">
        <View className="flex-row items-center gap-2 mb-2">
          <View className="w-10 h-10 rounded-full bg-amber-500 items-center justify-center">
            <FontAwesome name="car" size={20} color="#fff" />
          </View>
          <Text className="text-amber-700 dark:text-amber-400 font-semibold text-sm">
            Detailing profesional
          </Text>
        </View>
        <Text className="text-3xl font-bold text-slate-800 dark:text-white mb-2">
          Car Detailing
        </Text>
        <Text className="text-lg text-slate-600 dark:text-slate-300 max-w-sm">
          Cuidado premium para tu vehículo: lavado, pulido, encerado y más.
        </Text>
      </View>

      <View className="px-6 -mt-2">
        {/* CTA principal */}
        <Link href="/(tabs)/book" asChild>
          <Pressable className="bg-amber-500 rounded-2xl p-5 flex-row items-center justify-between active:opacity-90 mb-6">
            <View className="flex-row items-center gap-3">
              <View className="w-12 h-12 rounded-full bg-white/20 items-center justify-center">
                <FontAwesome name="calendar" size={22} color="#fff" />
              </View>
              <View>
                <Text className="text-white font-bold text-lg">Reservar cita</Text>
                <Text className="text-amber-100 text-sm">Elige servicio y fecha</Text>
              </View>
            </View>
            <FontAwesome name="chevron-right" size={18} color="#fff" />
          </Pressable>
        </Link>

        {/* Destacados */}
        <Text className="text-slate-800 dark:text-white font-bold text-lg mb-3">
          Qué hacemos
        </Text>
        <View className="gap-3 mb-6">
          {[
            { icon: 'tint' as const, title: 'Lavado completo', desc: 'Exterior e interior' },
            { icon: 'diamond' as const, title: 'Pulido y brillo', desc: 'Eliminación de rayaduras' },
            { icon: 'shield' as const, title: 'Encerado', desc: 'Protección duradera' },
            { icon: 'leaf' as const, title: 'Interior', desc: 'Cuero y tapicería' },
          ].map((item, i) => (
            <View
              key={i}
              className="bg-white dark:bg-slate-800 rounded-2xl p-4 flex-row items-center gap-4 border border-slate-100 dark:border-slate-700"
            >
              <View className="w-11 h-11 rounded-xl bg-amber-100 dark:bg-amber-900/30 items-center justify-center">
                <FontAwesome name={item.icon} size={20} color="#d97706" />
              </View>
              <View className="flex-1">
                <Text className="text-slate-800 dark:text-white font-semibold">
                  {item.title}
                </Text>
                <Text className="text-slate-500 dark:text-slate-400 text-sm">
                  {item.desc}
                </Text>
              </View>
              <FontAwesome name="chevron-right" size={12} color="#94a3b8" />
            </View>
          ))}
        </View>

        {/* Enlace servicios */}
        <Link href="/(tabs)/two" asChild>
          <Pressable className="bg-white dark:bg-slate-800 rounded-2xl p-4 flex-row items-center justify-between border border-slate-200 dark:border-slate-700 active:opacity-80 mb-6">
            <Text className="text-slate-800 dark:text-white font-medium">
              Ver todos los servicios y precios
            </Text>
            <FontAwesome name="arrow-right" size={14} color="#d97706" />
          </Pressable>
        </Link>

        {/* Contacto rápido */}
        <View className="rounded-2xl p-5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
          <Text className="text-slate-800 dark:text-white font-semibold mb-2">
            ¿Dudas?
          </Text>
          <Text className="text-slate-600 dark:text-slate-300 text-sm mb-3">
            Estamos a tu disposición por teléfono o email.
          </Text>
          <Link href="/(tabs)/contact" asChild>
            <Pressable className="bg-slate-100 dark:bg-slate-700 rounded-xl py-2.5 active:opacity-80">
              <Text className="text-slate-800 dark:text-white font-medium text-center">
                Ir a contacto
              </Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}

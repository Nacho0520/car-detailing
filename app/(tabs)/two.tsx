import { Text, View, ScrollView } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const services = [
  {
    icon: 'tint' as const,
    name: 'Lavado exterior e interior',
    desc: 'Lavado completo por fuera y limpieza de habitáculo.',
    from: 35,
  },
  {
    icon: 'diamond' as const,
    name: 'Pulido y eliminación de rayaduras',
    desc: 'Corrección de brillo y marcas superficiales.',
    from: 120,
  },
  {
    icon: 'shield' as const,
    name: 'Encerado y protección',
    desc: 'Cera o sellador para proteger la pintura.',
    from: 45,
  },
  {
    icon: 'circle' as const,
    name: 'Tratamiento de cuero',
    desc: 'Limpieza y acondicionamiento de piel.',
    from: 55,
  },
  {
    icon: 'cog' as const,
    name: 'Limpieza de motor',
    desc: 'Desengrase y aclarado del vano motor.',
    from: 40,
  },
  {
    icon: 'star' as const,
    name: 'Combo premium',
    desc: 'Lavado + pulido + encerado + interior.',
    from: 180,
  },
];

export default function ServicesScreen() {
  return (
    <ScrollView
      className="flex-1 bg-slate-50 dark:bg-slate-900"
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
    >
      <View className="mb-2 flex-row items-center gap-2">
        <FontAwesome name="list-alt" size={24} color="#d97706" />
        <Text className="text-2xl font-bold text-slate-800 dark:text-white">
          Servicios
        </Text>
      </View>
      <Text className="text-slate-600 dark:text-slate-300 mb-6">
        Precios orientativos. Pide presupuesto sin compromiso.
      </Text>

      <View className="gap-4">
        {services.map((s, i) => (
          <View
            key={i}
            className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700"
          >
            <View className="flex-row items-start gap-4">
              <View className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 items-center justify-center">
                <FontAwesome name={s.icon} size={22} color="#d97706" />
              </View>
              <View className="flex-1">
                <Text className="text-slate-800 dark:text-white font-semibold text-base mb-1">
                  {s.name}
                </Text>
                <Text className="text-slate-500 dark:text-slate-400 text-sm mb-2">
                  {s.desc}
                </Text>
                <View className="flex-row items-center gap-1">
                  <Text className="text-amber-600 dark:text-amber-400 font-bold">
                    Desde {s.from} €
                  </Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

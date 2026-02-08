import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function ModalScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-slate-50 dark:bg-slate-900">
      <ScrollView
        contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
        className="flex-1"
      >
        <View className="items-center mb-6">
          <View className="w-16 h-16 rounded-2xl bg-amber-500 items-center justify-center mb-4">
            <FontAwesome name="info-circle" size={32} color="#fff" />
          </View>
          <Text className="text-2xl font-bold text-slate-800 dark:text-white text-center mb-2">
            Sobre Car Detailing
          </Text>
          <Text className="text-slate-600 dark:text-slate-300 text-center">
            Versión 1.0
          </Text>
        </View>

        <View className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 mb-6">
          <Text className="text-slate-700 dark:text-slate-200 leading-6">
            App web y móvil para reservar y gestionar servicios de detailing profesional.
            Explora servicios, pide cita y contacta con nosotros cuando quieras.
          </Text>
        </View>

        <View className="gap-3 mb-8">
          {[
            'Catálogo de servicios con precios orientativos',
            'Solicitud de cita desde la app',
            'Contacto por teléfono y email',
            'Tema claro y oscuro',
          ].map((item, i) => (
            <View
              key={i}
              className="flex-row items-center gap-3 bg-white dark:bg-slate-800 rounded-xl py-3 px-4 border border-slate-100 dark:border-slate-700"
            >
              <FontAwesome name="check-circle" size={18} color="#d97706" />
              <Text className="text-slate-700 dark:text-slate-200 flex-1">{item}</Text>
            </View>
          ))}
        </View>

        <Pressable
          onPress={() => router.back()}
          className="bg-amber-500 rounded-xl py-4 active:opacity-90"
        >
          <Text className="text-white font-semibold text-center">Cerrar</Text>
        </Pressable>
      </ScrollView>
      <StatusBar style={Platform.OS === 'ios' ? 'dark' : 'auto'} />
    </View>
  );
}

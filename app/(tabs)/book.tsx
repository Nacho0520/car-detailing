import { useState } from 'react';
import {
  Text,
  View,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function BookScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim() || !service || !date.trim()) {
      Alert.alert('Campos requeridos', 'Por favor rellena nombre, teléfono, servicio y fecha.');
      return;
    }
    Alert.alert(
      'Solicitud enviada',
      `Gracias ${name}. Hemos recibido tu petición para ${service} el ${date}. Te contactaremos pronto para confirmar.`
    );
    setName('');
    setPhone('');
    setService('');
    setDate('');
    setNotes('');
  };

  const services = [
    'Lavado completo',
    'Pulido + encerado',
    'Interior profundo',
    'Combo premium',
  ];

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-slate-50 dark:bg-slate-900"
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="mb-2 flex-row items-center gap-2">
          <FontAwesome name="calendar-check-o" size={24} color="#d97706" />
          <Text className="text-2xl font-bold text-slate-800 dark:text-white">
            Reservar cita
          </Text>
        </View>
        <Text className="text-slate-600 dark:text-slate-300 mb-6">
          Elige servicio y fecha. Te confirmaremos por teléfono.
        </Text>

        <View className="gap-4">
          <View>
            <Text className="text-slate-700 dark:text-slate-200 font-medium mb-1">Nombre *</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Tu nombre"
              placeholderTextColor="#94a3b8"
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-3 text-slate-800 dark:text-white"
            />
          </View>
          <View>
            <Text className="text-slate-700 dark:text-slate-200 font-medium mb-1">Teléfono *</Text>
            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="600 000 000"
              placeholderTextColor="#94a3b8"
              keyboardType="phone-pad"
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-3 text-slate-800 dark:text-white"
            />
          </View>
          <View>
            <Text className="text-slate-700 dark:text-slate-200 font-medium mb-1">Servicio *</Text>
            <View className="flex-row flex-wrap gap-2">
              {services.map((s) => (
                <Pressable
                  key={s}
                  onPress={() => setService(s)}
                  className={`rounded-xl px-4 py-2 border ${
                    service === s
                      ? 'bg-amber-500 border-amber-500'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600'
                  }`}
                >
                  <Text
                    className={
                      service === s
                        ? 'text-white font-medium'
                        : 'text-slate-700 dark:text-slate-200'
                    }
                  >
                    {s}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
          <View>
            <Text className="text-slate-700 dark:text-slate-200 font-medium mb-1">Fecha preferida *</Text>
            <TextInput
              value={date}
              onChangeText={setDate}
              placeholder="Ej: 15 Feb 2025"
              placeholderTextColor="#94a3b8"
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-3 text-slate-800 dark:text-white"
            />
          </View>
          <View>
            <Text className="text-slate-700 dark:text-slate-200 font-medium mb-1">Notas</Text>
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Detalles adicionales..."
              placeholderTextColor="#94a3b8"
              multiline
              numberOfLines={3}
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-3 text-slate-800 dark:text-white min-h-[80px]"
            />
          </View>

          <Pressable
            onPress={handleSubmit}
            className="bg-amber-500 rounded-xl py-4 mt-2 active:opacity-90"
          >
            <Text className="text-white font-semibold text-center text-base">
              Enviar solicitud
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

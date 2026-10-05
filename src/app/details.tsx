import { WeatherCard } from "@/components/weatherCard";
import { getCurrentWeather } from "@/services/weatherServices";
import { detailsStyles } from "@/styles/details.stylles";
import { WeatherData } from "@/types/weather";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Details() {
  const [loading, setLoading] = useState<boolean>(false);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const { cityName } = useLocalSearchParams<{ cityName: string }>();

  useEffect(() => {
    if (cityName) getWeatherData();
  }, [cityName]);

  const getWeatherData = async () => {
    setLoading(true);
    setError(null);
    // Limpa o clima antigo para uma busca que falha não mostrar dados da anterior
    setWeatherData(null);

    const result = await getCurrentWeather(cityName as string);

    setLoading(false);

    if (result.success) {
      setWeatherData(result.data);
    } else {
      setError(result.error);
    }
  };

  return (
    <SafeAreaView style={detailsStyles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView style={detailsStyles.container}>
        <TouchableOpacity
          style={detailsStyles.backButton}
          onPress={() => router.back()}
        >
          <Text style={detailsStyles.backButtonText}>Voltar</Text>
        </TouchableOpacity>

        <View>
          <Text style={detailsStyles.title}>Clima Atual</Text>
          <Text style={detailsStyles.subTitle}>Buscando: {cityName}</Text>
        </View>

        {loading && (
          <View style={detailsStyles.loadingContainer}>
            <ActivityIndicator size="large" color="#4A90E2" />
            <Text style={detailsStyles.loadingText}>Carregando...</Text>
          </View>
        )}

        {/* Este bloco será substituído pelo seu componente de erro.
            Só aparece com a busca terminada (!loading) e com mensagem de erro */}
        {!loading && error && (
          <View style={detailsStyles.erroContainer}>
            <Text style={detailsStyles.errorText}>{error}</Text>

            {/* Reaproveita getWeatherData, que refaz a busca com o mesmo cityName */}
            <TouchableOpacity
              onPress={getWeatherData}
              style={detailsStyles.retryButton}
            >
              <Text style={detailsStyles.retryButtonText}>
                Tentar Novamente
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {!loading && !error && weatherData && (
          <WeatherCard weather={weatherData} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

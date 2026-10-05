import { useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { homeStyles } from "@/styles/home.styles";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
// Traz o reverseGeocodeAsync, que transforma coordenadas em endereço (cidade, estado...)
import * as Location from "expo-location";
import { useLocation } from "@/hooks/useLocation";
import { getCurrentWeatherByCoords } from "@/services/weatherServices";

export default function App() {
  const { getCurrentLocation } = useLocation();
  const [loading, setLoading] = useState<boolean>(false);

  const router = useRouter();

  const handleSearch = (cityName: string) => {
    const trimmedCity = cityName.trim();

    if (!trimmedCity) {
      Alert.alert("Atenção", "Digite o nome de uma cidade");
      return;
    }

    router.push({
      pathname: "/details",
      params: { cityName: trimmedCity },
    });
  };

  const handleLocation = async () => {
    // Ignora toques enquanto já está buscando
    if (loading) return;

    setLoading(true);

    try {
      const locationResult = await getCurrentLocation();

      if (!locationResult.success) {
        Alert.alert("Erro", locationResult.error);
        return;
      }

      const { latitude, longitude } = locationResult.coordinates;

      // Log só em desenvolvimento: mostra as coordenadas reais que o GPS devolveu
      if (__DEV__) {
        console.log("Coordenadas GPS:", latitude, longitude);
      }

      // Começa sem nome; tentamos descobrir pela fonte mais precisa primeiro
      let cityName: string | null = null;

      try {
        // O geocoder do aparelho devolve uma lista de endereços; pegamos o primeiro
        const [place] = await Location.reverseGeocodeAsync({
          latitude,
          longitude,
        });

        // "city" é a cidade; "subregion" é o plano B quando o aparelho não preenche a city
        cityName = place?.city ?? place?.subregion ?? null;
      } catch {
        // Geocoder pode falhar (sem internet, sem serviço do Google no Android).
        // Não é erro fatal: seguimos para o plano B abaixo
        cityName = null;
      }

      // Plano B: se o geocoder não achou nada, usa o nome que a OpenWeather devolve
      if (!cityName) {
        const weatherResult = await getCurrentWeatherByCoords(
          latitude,
          longitude,
        );

        if (!weatherResult.success) {
          Alert.alert("Erro", weatherResult.error);
          return;
        }

        cityName = weatherResult.data.name?.trim() || null;
      }

      // Se nenhuma das duas fontes deu nome, avisa em vez de abrir details vazio
      if (!cityName) {
        Alert.alert("Erro", "Não foi possível identificar a sua cidade");
        return;
      }

      router.push({
        pathname: "/details",
        params: { cityName },
      });
    } catch {
      Alert.alert("Erro", "Erro inesperado ao obter sua localização");
    } finally {
      // Roda sempre, então o loading nunca fica travado
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={homeStyles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView style={homeStyles.container}>
        <View style={homeStyles.header}>
          <Text style={homeStyles.title}>🌤️ Dev Tempo</Text>
          <Text style={homeStyles.subtitle}>
            Busque o clima em qualquer cidade
          </Text>
        </View>

        <SearchBar onSearch={handleSearch} />

        <TouchableOpacity
          onPress={handleLocation}
          style={homeStyles.gpsButton}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={"#fff"} size={"small"} />
          ) : (
            <Text style={homeStyles.gpsButtonText}>Usar minha localização</Text>
          )}
        </TouchableOpacity>

        <View style={homeStyles.emptyContainer}>
          <Text style={homeStyles.emptyText}>
            🌍 Digite o nome de uma cidade acima para começar
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

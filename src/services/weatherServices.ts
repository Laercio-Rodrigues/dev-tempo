// Tipos da resposta da API e do corpo de erro; só existem em tempo de compilação
import { WeatherData, WeatherError } from "@/types/weather";
// Cliente HTTP; AxiosError é o tipo usado em resolveStatus
import axios, { AxiosError } from "axios";

// ---------- Configuração ----------

// Expo só expõe ao app variáveis que começam com EXPO_PUBLIC_
const API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;

// Usa a URL do .env se existir, senão cai no endereço oficial da API
const BASE_URL =
  process.env.EXPO_PUBLIC_BASE_URL || "https://api.openweathermap.org/data/2.5";

// ---------- Tipos ----------

// União discriminada: o campo "success" diz ao TypeScript se existe "data" ou "error"
export type WeatherResult =
  | { success: true; data: WeatherData }
  | { success: false; error: string };

// ---------- Mensagens de erro ----------

// Traduz o status numa mensagem amigável para o usuário
const getErrorMessage = (statusCode: number): string => {
  switch (statusCode) {
    case 400:
      return "Requisição inválida";
    case 401:
      return "Chave de acesso inválida";
    case 404:
      return "Cidade não encontrada";
    case 429:
      return "Servidor sobrecarregado, tente novamente mais tarde";
    case 500:
      return "Erro interno do servidor, tente novamente mais tarde";
    case 503:
      return "Servidor temporariamente indisponível";
    default:
      // Cobre qualquer outro status, então não precisa de return depois do switch
      return "Erro ao buscar clima, tente novamente mais tarde";
  }
};

// Descobre o status real do erro, olhando o HTTP e também o corpo da resposta
const resolveStatus = (
  error: AxiosError<{ cod?: string | number }>,
): number => {
  // A OpenWeather manda "cod" no corpo (ex.: "404"); Number() converte string em número
  const bodyStatus = Number(error.response?.data?.cod);

  // Se o corpo trouxe um número válido ele vence; senão usa o status HTTP (ou 0 se não houver)
  return Number.isFinite(bodyStatus) && bodyStatus > 0
    ? bodyStatus
    : (error.response?.status ?? 0);
};

// ---------- Requisição compartilhada ----------

// ÚNICO ponto que faz a chamada HTTP. As funções públicas só montam os parâmetros de busca.
// Assim "appid", "lang", "units" e "timeout" ficam sempre presentes, nas duas buscas
const fetchWeather = async (
  searchParams: Record<string, string | number>,
): Promise<WeatherResult> => {
  // Falha cedo se a chave não foi carregada, apontando a causa real
  if (!API_KEY) {
    return { success: false, error: "Chave da API não configurada" };
  }

  try {
    const response = await axios.get<WeatherData>(`${BASE_URL}/weather`, {
      params: {
        ...searchParams, // "q" para cidade, ou "lat" e "lon" para coordenadas
        appid: API_KEY, // chave exigida pela OpenWeather (o que faltava nas coordenadas)
        lang: "pt_br", // descrições do clima em português
        units: "metric", // temperatura em °C em vez de Kelvin
      },
      timeout: 10000, // aborta após 10s para o app não ficar travado
    });

    return { success: true, data: response.data };
  } catch (error: unknown) {
    // "unknown" obriga a checar o tipo antes de usar o erro
    if (axios.isAxiosError<WeatherError>(error)) {
      // Log só em desenvolvimento: mostra o que a API respondeu de verdade
      if (__DEV__) {
        console.log(
          "Erro OpenWeather:",
          error.response?.status,
          error.response?.data,
        );
      }

      // Servidor respondeu com erro (400, 401, 404, 429...)
      if (error.response) {
        return {
          success: false,
          error: getErrorMessage(resolveStatus(error)),
        };
      }

      // Estourou o tempo limite de 10s
      if (error.code === "ECONNABORTED") {
        return {
          success: false,
          error: "Tempo de resposta esgotado, tente novamente",
        };
      }

      // A requisição saiu mas não voltou resposta: normalmente sem internet
      return { success: false, error: "Sem conexão com a internet" };
    }

    // Qualquer erro que não veio do axios
    return { success: false, error: "Erro ao buscar clima" };
  }
};

// ---------- Funções públicas ----------

export const getCurrentWeather = async (
  cityName: string,
): Promise<WeatherResult> => {
  // Remove espaços para não buscar " " ou " São Paulo "
  const trimmedCity = cityName.trim();

  // Evita gastar uma requisição com busca vazia
  if (!trimmedCity) {
    return { success: false, error: "Cidade não informada" };
  }

  // Delega para a função compartilhada, passando só o que muda: o nome da cidade
  return fetchWeather({ q: trimmedCity });
};

export const getCurrentWeatherByCoords = async (
  latitude: number,
  longitude: number,
): Promise<WeatherResult> => {
  // Number.isFinite rejeita NaN, Infinity e undefined (que o GPS pode devolver em falha)
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return { success: false, error: "Coordenadas inválidas" };
  }

  // Latitude vai de -90 a 90 e longitude de -180 a 180; fora disso a API devolve 400
  if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
    return { success: false, error: "Coordenadas fora do intervalo válido" };
  }

  // Delega para a função compartilhada, passando só o que muda: lat e lon
  return fetchWeather({ lat: latitude, lon: longitude });
};

// ---------- Utilitários ----------

// Monta a URL do ícone oficial; "@2x" pede a versão em alta resolução
export const getWeatherIcon = (iconCode: string): string => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

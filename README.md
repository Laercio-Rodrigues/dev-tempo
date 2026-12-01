# Dev Tempo

App de previsão do tempo para Android e iOS. Mostra o clima da sua localização ou de qualquer cidade que você buscar.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)

## Funcionalidades

- Clima da **localização atual**, com pedido de permissão ao usuário
- **Busca por cidade**
- Temperatura, sensação térmica, umidade e vento, com descrições em português
- Tela de detalhes
- Mensagens de erro claras: cidade não encontrada, chave inválida, servidor fora do ar, tempo esgotado

## Tecnologias

React Native · Expo · Expo Router · TypeScript · Axios · Expo Location · API [OpenWeather](https://openweathermap.org/api)

## Como rodar

Pré-requisitos: Node.js LTS, o app **Expo Go** no celular e uma chave gratuita da [OpenWeather](https://home.openweathermap.org/api_keys).

```bash
npm install
cp .env.example .env      # coloque sua chave em EXPO_PUBLIC_OPENWEATHER_API_KEY
npm start                 # leia o QR code com o Expo Go
```

| Script | O que faz |
| --- | --- |
| `npm start` | Servidor de desenvolvimento do Expo |
| `npm run android` | Abre no emulador Android |
| `npm run ios` | Abre no simulador iOS |
| `npm run web` | Abre no navegador |

## Estrutura

```
src/
  app/          telas (Expo Router): início e detalhes
  components/   barra de busca e card do clima
  hooks/        useLocation: permissão e coordenadas do aparelho
  services/     chamadas à OpenWeather, com tratamento de erros
  types/        tipos da resposta da API
  styles/       cores e estilos de cada tela
```

---

Feito por [Laércio Rodrigues](https://github.com/Laercio-Rodrigues) · [LinkedIn](https://www.linkedin.com/in/laerrciorodriguess)

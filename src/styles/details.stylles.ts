import { StyleSheet } from "react-native";
import { colors, spacing, typography } from "./colors";

// Sombra reutilizável: definida uma vez para os elementos "elevados" ficarem consistentes
const softShadow = {
  shadowColor: "#000", // sombra neutra; cores fortes ficam pesadas em cards
  shadowOffset: { width: 0, height: 4 }, // deslocada para baixo simula elevação
  shadowOpacity: 0.08, // opacidade baixa deixa a sombra sutil, visual mais limpo
  shadowRadius: 12, // raio grande espalha a sombra de forma suave
  elevation: 3, // o Android ignora shadow* e usa só elevation
};

export const detailsStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    flex: 1,
  },

  // Vira uma "pílula": fundo de card + cantos totalmente arredondados parecem um botão de verdade
  backButton: {
    alignSelf: "flex-start", // sem isso o botão esticaria na largura toda
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.cardBackground,
    borderRadius: 999, // valor alto garante cantos 100% redondos em qualquer altura
    ...softShadow,
  },

  backButtonText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: "600", // peso maior dá aparência de ação clicável
  },

  // Não está sendo usado no details.tsx; para aplicar, coloque style={detailsStyles.header} na View do título
  header: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },

  title: {
    ...typography.title,
    color: colors.text,
    textAlign: "center",
    fontWeight: "800", // mesmo peso da home, para as telas parecerem do mesmo app
    letterSpacing: -0.5, // títulos grandes ficam mais elegantes com letras mais próximas
    marginTop: spacing.lg, // afasta o título do botão voltar
  },

  subTitle: {
    ...typography.subtitle,
    textAlign: "center",
    marginTop: spacing.xs,
    color: colors.textSecondary, // cor mais suave reforça a hierarquia
    lineHeight: 22, // altura de linha maior melhora a leitura
  },

  // flex: 1 não funciona bem dentro de ScrollView; minHeight garante a altura do estado de loading
  loadingContainer: {
    minHeight: 240,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: spacing.xl,
  },

  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },

  // Erro vira um card: destaca a mensagem e o botão como um bloco único
  erroContainer: {
    alignItems: "center",
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    padding: spacing.lg,
    backgroundColor: colors.cardBackground,
    borderRadius: 20,
    ...softShadow,
  },

  // Alias com o nome escrito certo; assim o ErrorMessage pode usar qualquer um dos dois
  errorContainer: {
    alignItems: "center",
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    padding: spacing.lg,
    backgroundColor: colors.cardBackground,
    borderRadius: 20,
    ...softShadow,
  },

  errorText: {
    color: colors.error,
    fontSize: 18, // 20 era grande demais para um card; 18 fica proporcional
    textAlign: "center",
    marginBottom: spacing.sm,
    fontWeight: "600",
    lineHeight: 26,
  },

  retryButton: {
    backgroundColor: colors.primary,
    borderRadius: 14, // mesmo raio do botão de GPS da home
    paddingVertical: spacing.sm + 4, // botão mais alto é mais fácil de tocar
    paddingHorizontal: spacing.xl,
    marginTop: spacing.md,
    minHeight: 48, // altura mínima recomendada para áreas de toque
    alignItems: "center",
    justifyContent: "center",
    // Sombra com a cor do botão cria o brilho moderno, igual ao gpsButton
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },

  retryButtonText: {
    color: colors.cardBackground,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3, // espaçamento leve em botões melhora a legibilidade
  },
});
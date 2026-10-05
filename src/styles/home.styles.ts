import { StyleSheet } from "react-native";
import { colors, spacing, typography } from "./colors";

export const homeStyles = StyleSheet.create({
  // Ocupa a tela toda e pinta o fundo; a SafeAreaView já protege notch e barra de status
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // flex: 1 faz o ScrollView ocupar o espaço disponível dentro da safeArea
  container: {
    flex: 1,
  },

  // Mais espaço no topo dá respiro e cria hierarquia visual entre o cabeçalho e o conteúdo
  header: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg ?? spacing.md,
    paddingHorizontal: spacing.md,
  },

  title: {
    ...typography.title, // mantém o tamanho e a fonte definidos no seu tema
    color: colors.text,
    textAlign: "center",
    fontWeight: "800", // peso extra-bold: títulos fortes passam sensação de produto polido
    letterSpacing: -0.5, // letras levemente mais juntas deixam títulos grandes mais elegantes
  },

  subtitle: {
    ...typography.subtitle,
    color: colors.textSecondary, // cor mais suave que o título reforça a hierarquia
    textAlign: "center",
    marginTop: spacing.xs,
    lineHeight: 22, // altura de linha maior melhora a leitura de textos menores
  },

  // Vira uma área tracejada, padrão comum de "estado vazio" em apps profissionais
  emptyContainer: {
    minHeight: 200, // flex: 1 não funciona dentro de ScrollView; minHeight garante a altura
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: spacing.md, // alinha as bordas com o botão e a barra de busca
    marginTop: spacing.lg ?? spacing.md,
    padding: spacing.xl,
    borderWidth: 1.5,
    borderStyle: "dashed", // borda tracejada indica "espaço esperando conteúdo"
    borderColor: colors.textLight,
    borderRadius: 20, // cantos bem arredondados combinam com o visual moderno
  },

  emptyText: {
    ...typography.body,
    color: colors.textLight,
    textAlign: "center",
    lineHeight: 24, // evita que o texto fique apertado quando quebra em duas linhas
  },

  gpsButton: {
    backgroundColor: colors.primary,
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    paddingVertical: spacing.sm + 6, // botão um pouco mais alto é mais fácil de tocar
    borderRadius: 14, // raio maior que o anterior (8) dá aparência mais atual
    alignItems: "center",
    justifyContent: "center",
    minHeight: 52, // 48 é o mínimo recomendado para toque; 52 deixa mais confortável
    // Sombra colorida com a cor do botão cria efeito de "brilho" moderno (iOS)
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 }, // sombra deslocada para baixo simula elevação
    shadowOpacity: 0.3, // baixa opacidade deixa a sombra suave e não pesada
    shadowRadius: 10, // quanto maior, mais difusa a sombra
    // O Android ignora as props shadow* e usa apenas elevation
    elevation: 6,
  },

  gpsButtonText: {
    color: colors.background, // texto na cor do fundo contrasta com o botão colorido
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3, // espaçamento leve em botões melhora a legibilidade
  },
});
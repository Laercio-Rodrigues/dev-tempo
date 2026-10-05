import { StyleSheet } from "react-native";
import { colors, spacing } from "./colors";

export const searchBarStyles = StyleSheet.create({
  // Mantém o espaçamento lateral igual ao do botão de GPS e dos cards (spacing.md)
  container: {
    padding: spacing.md,
  },

  // Linha com input e botão lado a lado; o gap separa os dois sem precisar de margin
  inputContainer: {
    flexDirection: "row",
    gap: spacing.sm + 4, // um pouco menor que spacing.md deixa o conjunto mais compacto e coeso
  },

  input: {
    flex: 1, // o input ocupa todo o espaço que o botão não usa
    backgroundColor: colors.cardBackground,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14, // mesmo raio do botão de GPS e do botão de tentar novamente
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    fontSize: 16,
    color: colors.text,
    minHeight: 52, // mesma altura do botão de GPS para tudo alinhar visualmente
    // Sombra suave dá a sensação de campo elevado, sem pesar o visual
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2, // o Android ignora shadow* e usa só elevation
  },

  button: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingHorizontal: spacing.lg,
    minHeight: 52, // mesma altura do input, assim os dois ficam alinhados na linha
    alignItems: "center",
    justifyContent: "center",
    // Sombra com a cor do botão cria o brilho moderno, igual ao gpsButton
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },

  buttonText: {
    color: colors.cardBackground,
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.3, // espaçamento leve em botões melhora a legibilidade
  },
});

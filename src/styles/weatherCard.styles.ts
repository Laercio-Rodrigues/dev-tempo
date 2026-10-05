import { StyleSheet } from "react-native";
import { colors, spacing, typography } from "./colors";

export const weatherCardStyles = StyleSheet.create({
  // Card principal: raio 20 e sombra suave seguem o padrão do card de erro do details
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 20,
    paddingVertical: spacing.xl, // mais respiro vertical valoriza o número da temperatura
    paddingHorizontal: spacing.lg,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
    alignItems: "center",
    // Sombra neutra e suave: dá elevação sem pesar o visual
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3, // o Android ignora shadow* e usa só elevation
  },

  cityName: {
    ...typography.title, // mantém tamanho e fonte do seu tema
    color: colors.text,
    marginBottom: spacing.xs,
    fontWeight: "800", // mesmo peso dos títulos das outras telas
    letterSpacing: -0.5, // títulos grandes ficam mais elegantes com letras mais próximas
    textAlign: "center", // nomes longos de cidade quebram de forma centralizada
  },

  weatherIcon: {
    width: 110, // um pouco maior que 100 dá mais destaque ao ícone do clima
    height: 110,
    marginBottom: spacing.xs,
  },

  // A temperatura é a informação principal, então é o maior elemento do card
  temperature: {
    fontSize: 72,
    fontWeight: "200" as const, // peso fino em números grandes é o visual clássico de apps de clima
    color: colors.primary,
    marginVertical: spacing.sm,
    letterSpacing: -2, // números grandes precisam de espaçamento negativo para não parecerem soltos
  },

  description: {
    ...typography.subtitle,
    color: colors.textSecondary,
    textTransform: "capitalize", // "céu limpo" vira "Céu Limpo"
    marginBottom: spacing.md,
    fontWeight: "500",
  },

  // Linha com os 3 detalhes (sensação, umidade, vento) separada por uma linha fina
  detailsConatiner: {
    flexDirection: "row",
    justifyContent: "space-around", // distribui os itens igualmente na largura do card
    alignSelf: "stretch", // faz o container ocupar a largura toda (o card usa alignItems: center)
    marginTop: spacing.md,
    paddingTop: spacing.lg,
    borderTopWidth: 1, // linha divisória entre a temperatura e os detalhes
    borderTopColor: colors.border,
    gap: spacing.md,
  },

  detailItems: {
    alignItems: "center",
    flex: 1, // cada item ocupa a mesma largura, assim os 3 ficam alinhados
  },

  // Rótulo pequeno em maiúsculas, padrão comum em painéis de dados
  dataillabel: {
    ...typography.caption,
    color: colors.textLight,
    marginBottom: spacing.xs,
    textTransform: "uppercase",
    letterSpacing: 0.8, // maiúsculas pequenas ficam mais legíveis com espaçamento
    fontWeight: "600",
  },

  // Valor com mais destaque que o rótulo: hierarquia clara entre os dois
  datailValue: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
  },
});
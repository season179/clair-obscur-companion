import { StyleSheet } from "react-native";
import Markdown from "react-native-markdown-display";
import { colors } from "../../lib/theme";

interface MarkdownViewProps {
  content: string;
}

export function MarkdownView({ content }: MarkdownViewProps) {
  return <Markdown style={styles}>{content}</Markdown>;
}

const styles = StyleSheet.create({
  body: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 24,
  },
  heading1: {
    color: colors.textBright,
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 24,
    marginBottom: 12,
  },
  heading2: {
    color: colors.textBright,
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },
  heading3: {
    color: colors.textBright,
    fontSize: 20,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 8,
  },
  paragraph: {
    marginVertical: 8,
  },
  strong: {
    color: colors.textBright,
    fontWeight: "bold",
  },
  em: {
    fontStyle: "italic",
  },
  bullet_list: {
    marginVertical: 8,
  },
  ordered_list: {
    marginVertical: 8,
  },
  list_item: {
    marginVertical: 4,
  },
  table: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    marginVertical: 12,
  },
  thead: {
    backgroundColor: colors.backgroundSecondary,
  },
  th: {
    padding: 12,
    fontWeight: "bold",
    color: colors.textBright,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tr: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  td: {
    padding: 12,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  code_inline: {
    backgroundColor: colors.backgroundSecondary,
    color: colors.primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontFamily: "monospace",
  },
  fence: {
    backgroundColor: colors.backgroundSecondary,
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
    color: colors.text,
  },
  code_block: {
    backgroundColor: colors.backgroundSecondary,
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
    color: colors.text,
  },
  blockquote: {
    backgroundColor: colors.backgroundSecondary,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    paddingLeft: 12,
    paddingVertical: 8,
    marginVertical: 8,
  },
  hr: {
    backgroundColor: colors.backgroundTertiary,
    height: 1,
    marginVertical: 16,
  },
  link: {
    color: colors.primary,
    textDecorationLine: "underline",
  },
});

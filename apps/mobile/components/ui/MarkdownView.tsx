import { StyleSheet } from "react-native";
import { Markdown } from "@docren/react-native-markdown";

interface MarkdownViewProps {
  content: string;
}

export function MarkdownView({ content }: MarkdownViewProps) {
  return (
    <Markdown
      markdown={content}
      styles={styles}
    />
  );
}

const styles = StyleSheet.create({
  body: {
    color: "#e0e0e0",
    fontSize: 16,
    lineHeight: 24,
  },
  heading1: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 24,
    marginBottom: 12,
  },
  heading2: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },
  heading3: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 8,
  },
  paragraph: {
    marginVertical: 8,
  },
  strong: {
    color: "#fff",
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
    borderColor: "#3a3a4a",
    borderRadius: 8,
    marginVertical: 12,
  },
  thead: {
    backgroundColor: "#2a2a3a",
  },
  th: {
    padding: 12,
    fontWeight: "bold",
    color: "#fff",
  },
  tr: {
    borderBottomWidth: 1,
    borderBottomColor: "#3a3a4a",
  },
  td: {
    padding: 12,
    color: "#e0e0e0",
  },
  code_inline: {
    backgroundColor: "#2a2a3a",
    color: "#8b5cf6",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontFamily: "monospace",
  },
  code_block: {
    backgroundColor: "#2a2a3a",
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  blockquote: {
    backgroundColor: "#2a2a3a",
    borderLeftWidth: 4,
    borderLeftColor: "#8b5cf6",
    paddingLeft: 12,
    paddingVertical: 8,
    marginVertical: 8,
  },
  hr: {
    backgroundColor: "#3a3a4a",
    height: 1,
    marginVertical: 16,
  },
  link: {
    color: "#8b5cf6",
    textDecorationLine: "underline",
  },
});

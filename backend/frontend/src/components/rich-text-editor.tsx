"use client";

import { useState } from "react";
import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TextStyle, FontSize } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import { Bold, Italic, List, ListOrdered, Code2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const FONT_SIZES = [
  { label: "Küçük", value: "13px" },
  { label: "Normal", value: "16px" },
  { label: "Orta", value: "20px" },
  { label: "Büyük", value: "28px" },
  { label: "Başlık", value: "36px" },
];

const COLORS = ["#0f172a", "#e85d26", "#1e3a5f", "#dc2626", "#16a34a", "#2563eb", "#7c3aed", "#64748b"];

function Toolbar({
  editor,
  htmlMode,
  onToggleHtmlMode,
}: {
  editor: Editor;
  htmlMode: boolean;
  onToggleHtmlMode: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-input bg-muted/30 p-1.5">
      <Button
        type="button"
        variant={editor.isActive("bold") ? "secondary" : "ghost"}
        size="icon-sm"
        disabled={htmlMode}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold className="h-3.5 w-3.5" />
      </Button>
      <Button
        type="button"
        variant={editor.isActive("italic") ? "secondary" : "ghost"}
        size="icon-sm"
        disabled={htmlMode}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic className="h-3.5 w-3.5" />
      </Button>
      <Button
        type="button"
        variant={editor.isActive("bulletList") ? "secondary" : "ghost"}
        size="icon-sm"
        disabled={htmlMode}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List className="h-3.5 w-3.5" />
      </Button>
      <Button
        type="button"
        variant={editor.isActive("orderedList") ? "secondary" : "ghost"}
        size="icon-sm"
        disabled={htmlMode}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered className="h-3.5 w-3.5" />
      </Button>

      <div className="mx-1 h-5 w-px bg-border" />

      <Select
        disabled={htmlMode}
        onValueChange={(size) => editor.chain().focus().setFontSize(size).run()}
      >
        <SelectTrigger size="sm" className="h-7 w-[100px] text-xs">
          <SelectValue placeholder="Yazı Boyutu" />
        </SelectTrigger>
        <SelectContent>
          {FONT_SIZES.map((s) => (
            <SelectItem key={s.value} value={s.value}>
              {s.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex items-center gap-0.5 pl-1">
        {COLORS.map((color) => (
          <button
            key={color}
            type="button"
            disabled={htmlMode}
            className="h-5 w-5 shrink-0 rounded-full ring-1 ring-border transition-transform hover:scale-110 disabled:opacity-40"
            style={{ backgroundColor: color }}
            onClick={() => editor.chain().focus().setColor(color).run()}
          />
        ))}
      </div>

      <div className="ml-auto">
        <Button type="button" variant={htmlMode ? "secondary" : "ghost"} size="sm" onClick={onToggleHtmlMode}>
          {htmlMode ? <Eye className="h-3.5 w-3.5" /> : <Code2 className="h-3.5 w-3.5" />}
          {htmlMode ? "Önizleme" : "HTML Kod"}
        </Button>
      </div>
    </div>
  );
}

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
}

export function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const [htmlMode, setHtmlMode] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit, TextStyle, Color, FontSize],
    content: value,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class: "prose prose-sm max-w-none min-h-[220px] px-3 py-2.5 focus:outline-none",
      },
    },
  });

  if (!editor) return null;

  return (
    <div className="overflow-hidden rounded-lg border border-input">
      <Toolbar
        editor={editor}
        htmlMode={htmlMode}
        onToggleHtmlMode={() => {
          if (htmlMode) {
            editor.commands.setContent(value);
          }
          setHtmlMode((prev) => !prev);
        }}
      />
      {htmlMode ? (
        <Textarea
          rows={10}
          className="rounded-none border-0 font-mono text-xs focus-visible:ring-0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <EditorContent editor={editor} />
      )}
    </div>
  );
}

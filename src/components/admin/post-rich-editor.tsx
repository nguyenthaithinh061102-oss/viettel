"use client";

import { useEffect, useRef } from "react";
import {
  Bold,
  Code,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  htmlToMarkdown,
  markdownToHtml,
  sanitizePostHtml,
} from "@/lib/post-body";
import { cn } from "@/lib/utils";

type EditorMode = "markdown" | "rich";
type ViewMode = "edit" | "preview" | "split";

type PostRichEditorProps = {
  value: string;
  onChange: (value: string) => void;
  mode: EditorMode;
  onModeChange: (mode: EditorMode) => void;
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
};

const articleClass =
  "text-sm leading-7 text-foreground [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-[#ee0033]/40 [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:mb-2 [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:mt-3 [&_h3]:text-lg [&_h3]:font-semibold [&_img]:my-3 [&_img]:max-h-80 [&_img]:rounded-lg [&_li]:ml-5 [&_ol]:list-decimal [&_p]:mb-3 [&_ul]:list-disc";

function Preview({ html }: { html: string }) {
  return (
    <div
      className={cn("min-h-64 rounded-lg bg-white p-4", articleClass)}
      dangerouslySetInnerHTML={{ __html: sanitizePostHtml(html) || "<p class='text-muted-foreground'>Chưa có nội dung.</p>" }}
    />
  );
}

export function PostRichEditor({
  value,
  onChange,
  mode,
  onModeChange,
  view,
  onViewChange,
}: PostRichEditorProps) {
  const richRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = richRef.current;
    if (!node || mode !== "rich") return;
    if (document.activeElement === node) return;
    if (node.innerHTML !== value) node.innerHTML = value;
  }, [mode, value]);

  function emitRich() {
    onChange(richRef.current?.innerHTML ?? "");
  }

  function run(command: string, arg?: string) {
    richRef.current?.focus();
    document.execCommand(command, false, arg);
    emitRich();
  }

  function switchMode(next: EditorMode) {
    if (next === mode) return;
    onChange(next === "markdown" ? htmlToMarkdown(value) : markdownToHtml(value));
    onModeChange(next);
  }

  const previewHtml = mode === "markdown" ? markdownToHtml(value) : value;
  const showPreview = view !== "edit";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg bg-muted p-0.5">
          <ModeButton active={mode === "markdown"} onClick={() => switchMode("markdown")}>
            Markdown
          </ModeButton>
          <ModeButton active={mode === "rich"} onClick={() => switchMode("rich")}>
            Trình soạn thảo
          </ModeButton>
        </div>
        <div className="inline-flex rounded-lg bg-muted p-0.5">
          <ModeButton active={view === "edit"} onClick={() => onViewChange("edit")}>
            Soạn thảo
          </ModeButton>
          <ModeButton active={view === "preview"} onClick={() => onViewChange("preview")}>
            Xem trước & xuất bản
          </ModeButton>
          <ModeButton active={view === "split"} onClick={() => onViewChange("split")}>
            Song song
          </ModeButton>
        </div>
      </div>

      {mode === "rich" && view !== "preview" ? (
        <div className="flex flex-wrap items-center gap-1 rounded-lg border bg-white p-1">
          <ToolButton label="Đậm" onClick={() => run("bold")}>
            <Bold />
          </ToolButton>
          <ToolButton label="Nghiêng" onClick={() => run("italic")}>
            <Italic />
          </ToolButton>
          <ToolButton label="Gạch chân" onClick={() => run("underline")}>
            <Underline />
          </ToolButton>
          <ToolButton label="Gạch ngang" onClick={() => run("strikeThrough")}>
            <Strikethrough />
          </ToolButton>
          <ToolButton
            label="Mã"
            onClick={() => {
              const selected = window.getSelection()?.toString() || "mã";
              run("insertHTML", `<code>${selected}</code>`);
            }}
          >
            <Code />
          </ToolButton>
          <select
            aria-label="Kiểu đoạn"
            className="h-7 rounded-md border bg-background px-2 text-xs"
            defaultValue="P"
            onChange={(event) => {
              run("formatBlock", event.target.value);
              event.target.value = "P";
            }}
          >
            <option value="P">Normal</option>
            <option value="H2">H2</option>
            <option value="H3">H3</option>
          </select>
          <ToolButton label="Trích dẫn" onClick={() => run("formatBlock", "BLOCKQUOTE")}>
            <Quote />
          </ToolButton>
          <ToolButton label="Danh sách" onClick={() => run("insertUnorderedList")}>
            <List />
          </ToolButton>
          <ToolButton label="Danh sách số" onClick={() => run("insertOrderedList")}>
            <ListOrdered />
          </ToolButton>
          <ToolButton
            label="Liên kết"
            onClick={() => {
              const href = window.prompt("Đường dẫn liên kết");
              if (href) run("createLink", href);
            }}
          >
            <Link2 />
          </ToolButton>
          <ToolButton
            label="Ảnh trong bài"
            onClick={() => {
              const src = window.prompt("Đường dẫn ảnh");
              if (src) run("insertImage", src);
            }}
          >
            <ImageIcon />
          </ToolButton>
          <ToolButton label="Hoàn tác" onClick={() => run("undo")}>
            <Undo2 />
          </ToolButton>
          <ToolButton label="Làm lại" onClick={() => run("redo")}>
            <Redo2 />
          </ToolButton>
        </div>
      ) : null}

      <div className={cn("grid gap-3", view === "split" && "lg:grid-cols-2")}>
        <div className={cn(view === "preview" && "hidden")}>
          {mode === "markdown" ? (
            <Textarea
              value={value}
              onChange={(event) => onChange(event.target.value)}
              rows={16}
              className="min-h-80 font-mono text-sm"
              placeholder="Viết nội dung bằng Markdown..."
            />
          ) : (
            <div
              ref={richRef}
              contentEditable
              role="textbox"
              aria-label="Nội dung bài viết"
              aria-multiline="true"
              className={cn(
                "min-h-80 rounded-lg border bg-white p-4 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                articleClass
              )}
              onInput={emitRich}
              suppressContentEditableWarning
            />
          )}
        </div>
        {showPreview ? <Preview html={previewHtml} /> : null}
      </div>
    </div>
  );
}

function ModeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-md px-2.5 py-1 text-xs font-medium",
        active ? "bg-white text-foreground shadow-sm" : "text-muted-foreground"
      )}
    >
      {children}
    </button>
  );
}

function ToolButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button type="button" variant="ghost" size="icon-sm" aria-label={label} title={label} onClick={onClick}>
      {children}
    </Button>
  );
}

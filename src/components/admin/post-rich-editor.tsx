"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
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
  TextQuote,
  Underline,
  Undo2,
} from "lucide-react";
import { toast } from "@/components/admin/admin-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { uploadMedia } from "@/lib/media-storage";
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
  readOnly?: boolean;
};

const articleClass =
  "text-sm leading-7 text-foreground [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-[#ee0033]/40 [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:mb-2 [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:mt-3 [&_h3]:text-lg [&_h3]:font-semibold [&_img]:my-3 [&_img]:max-h-80 [&_img]:rounded-lg [&_li]:ml-5 [&_ol]:list-decimal [&_p]:mb-3 [&_q]:before:content-['“'] [&_q]:after:content-['”'] [&_ul]:list-disc";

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
  readOnly = false,
}: PostRichEditorProps) {
  const richRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLInputElement>(null);
  const [marks, setMarks] = useState({
    bold: false,
    italic: false,
    underline: false,
    strike: false,
    list: false,
    ordered: false,
    left: true,
    center: false,
    right: false,
    block: "p",
  });

  function syncMarks() {
    const block = (document.queryCommandValue("formatBlock") || "p")
      .toString()
      .replace(/[<>]/g, "")
      .toLowerCase();
    setMarks({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline"),
      strike: document.queryCommandState("strikeThrough"),
      list: document.queryCommandState("insertUnorderedList"),
      ordered: document.queryCommandState("insertOrderedList"),
      left: document.queryCommandState("justifyLeft"),
      center: document.queryCommandState("justifyCenter"),
      right: document.queryCommandState("justifyRight"),
      block: block || "p",
    });
  }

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
    syncMarks();
  }

  useEffect(() => {
    function onSelection() {
      const node = richRef.current;
      const selection = document.getSelection();
      if (!node || !selection?.anchorNode || !node.contains(selection.anchorNode)) return;
      syncMarks();
    }
    document.addEventListener("selectionchange", onSelection);
    return () => document.removeEventListener("selectionchange", onSelection);
  }, []);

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
            Soạn chữ
          </ModeButton>
          <ModeButton active={mode === "rich"} onClick={() => switchMode("rich")}>
            Soạn có định dạng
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

      {mode === "rich" && view !== "preview" && !readOnly ? (
        <div className="flex flex-wrap items-center gap-0.5 rounded-lg border bg-white p-1">
          <ToolButton label="Đậm" active={marks.bold} onClick={() => run("bold")}>
            <Bold />
          </ToolButton>
          <ToolButton label="Nghiêng" active={marks.italic} onClick={() => run("italic")}>
            <Italic />
          </ToolButton>
          <ToolButton label="Gạch chân" active={marks.underline} onClick={() => run("underline")}>
            <Underline />
          </ToolButton>
          <ToolButton label="Gạch ngang" active={marks.strike} onClick={() => run("strikeThrough")}>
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
            className="mx-1 h-7 rounded-md border bg-background px-2 text-xs font-medium"
            value={marks.block === "h2" ? "H2" : marks.block === "h3" ? "H3" : "P"}
            onChange={(event) => run("formatBlock", event.target.value)}
          >
            <option value="P">Normal</option>
            <option value="H2">H2</option>
            <option value="H3">H3</option>
          </select>
          <TextTool label="H2" active={marks.block === "h2"} onClick={() => run("formatBlock", "H2")} />
          <TextTool label="H3" active={marks.block === "h3"} onClick={() => run("formatBlock", "H3")} />
          <TextTool
            label="P"
            active={marks.block === "p" || marks.block === "div"}
            onClick={() => run("formatBlock", "P")}
          />
          <ToolButton
            label="Trích dẫn ngắn"
            active={marks.block === "blockquote"}
            onClick={() => {
              const selected = window.getSelection()?.toString() || "trích dẫn";
              run("insertHTML", `<q>${selected}</q>`);
            }}
          >
            <Quote />
          </ToolButton>
          <ToolButton
            label="Đoạn trích dẫn"
            active={marks.block === "blockquote"}
            onClick={() => run("formatBlock", "BLOCKQUOTE")}
          >
            <TextQuote />
          </ToolButton>
          <ToolButton label="Danh sách" active={marks.list} onClick={() => run("insertUnorderedList")}>
            <List />
          </ToolButton>
          <ToolButton label="Danh sách số" active={marks.ordered} onClick={() => run("insertOrderedList")}>
            <ListOrdered />
          </ToolButton>
          <ToolButton label="Căn trái" active={marks.left} onClick={() => run("justifyLeft")}>
            <AlignLeft />
          </ToolButton>
          <ToolButton label="Căn giữa" active={marks.center} onClick={() => run("justifyCenter")}>
            <AlignCenter />
          </ToolButton>
          <ToolButton label="Căn phải" active={marks.right} onClick={() => run("justifyRight")}>
            <AlignRight />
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
          <ToolButton label="Ảnh trong bài" onClick={() => imageRef.current?.click()}>
            <ImageIcon />
          </ToolButton>
          <input
            ref={imageRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (!file) return;
              void uploadMedia(file, "card").then((uploaded) => {
                if (uploaded.error || !uploaded.url) {
                  toast({
                    title: "Chưa tải được ảnh",
                    description: uploaded.error ?? "Hãy thử lại.",
                    tone: "destructive",
                  });
                  return;
                }
                run("insertImage", uploaded.url);
              });
            }}
          />
          <span className="mx-1 h-4 w-px bg-border" />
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
              readOnly={readOnly}
              className="min-h-80 font-mono text-sm"
              placeholder="Viết nội dung bài viết..."
            />
          ) : (
            <div
              ref={richRef}
              contentEditable={!readOnly}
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
  active = false,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      aria-pressed={active}
      title={label}
      onClick={onClick}
      className={cn(active && "bg-muted text-foreground")}
    >
      {children}
    </Button>
  );
}

function TextTool({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      title={label}
      onClick={onClick}
      className={cn(
        "inline-flex h-7 min-w-7 items-center justify-center rounded-md px-1.5 text-xs font-semibold",
        active ? "bg-foreground text-background" : "text-foreground hover:bg-muted"
      )}
    >
      {label}
    </button>
  );
}

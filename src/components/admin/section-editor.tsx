"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useAdminAccess } from "@/components/admin/admin-access";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  getPackageDisplayName,
  type InstallPromo,
  type InstallPromoLine,
  type PackageCategory,
  type ServicePackage,
} from "@/lib/content";
import {
  fetchPackageEdits,
  packageEditErrorMessage,
  packageFromStoredEdit,
  savePackageEdit,
  type PackageEdit,
  type PackageEditDetails,
} from "@/lib/package-edits";

type Draft = {
  display_name: string;
  price: string;
  description: string;
  promo: string;
  price_note: string;
  headline: string;
  install_fee: string;
  features: string;
  conditions: string;
  area_zone: string;
  equipment: string;
  standalone: string;
  combo_entertainment_app: string;
  combo_entertainment_box: string;
  combo_premium_app: string;
  combo_premium_box: string;
  domestic_bandwidth: string;
  international_bandwidth: string;
  ip_type: string;
};

const promoSlug: Record<InstallPromoLine, string> = {
  wifi6: "__promo_wifi6",
  wifi7: "__promo_wifi7",
  business: "__promo_business",
  tv: "__promo_tv",
  camera: "__promo_camera",
  smoke: "__promo_smoke",
};

const promoLabel: Record<InstallPromoLine, string> = {
  wifi6: "Ưu đãi lắp đặt Wi-Fi 6",
  wifi7: "Ưu đãi lắp đặt Wi-Fi 7",
  business: "Ghi chú doanh nghiệp",
  tv: "Ưu đãi truyền hình",
  camera: "Ưu đãi camera",
  smoke: "Ưu đãi cảm biến khói",
};

const promoEditorLines: InstallPromoLine[] = ["wifi6", "wifi7", "business"];

type SectionEditorProps = {
  category: PackageCategory;
  title: string;
  publicPath: string;
};

function emptyDraft(): Draft {
  return {
    display_name: "",
    price: "",
    description: "",
    promo: "",
    price_note: "",
    headline: "",
    install_fee: "",
    features: "",
    conditions: "",
    area_zone: "",
    equipment: "",
    standalone: "",
    combo_entertainment_app: "",
    combo_entertainment_box: "",
    combo_premium_app: "",
    combo_premium_box: "",
    domestic_bandwidth: "",
    international_bandwidth: "",
    ip_type: "",
  };
}

function blankPackage(category: PackageCategory, slug: string): ServicePackage {
  return {
    slug,
    category,
    name: "",
    displayName: "",
    price: "",
    headline: "",
    installFee: "",
    description: "",
    features: [],
    conditions: [],
    internetPricing:
      category === "internet"
        ? {
            equipment: "",
            standalone: "",
            areaZone: "",
          }
        : undefined,
  };
}

function draftFor(item: ServicePackage, edit?: PackageEdit): Draft {
  const details = edit?.details ?? {};
  const pricing = item.internetPricing;
  return {
    display_name: edit?.display_name || getPackageDisplayName(item),
    price: edit?.price || item.price,
    description: edit?.description || item.description,
    promo: details.promo || item.promo || "",
    price_note: details.price_note || item.priceNote || "",
    headline: details.headline || item.headline,
    install_fee: details.install_fee || item.installFee,
    features: details.features || item.features.join("\n"),
    conditions: details.conditions || item.conditions.join("\n"),
    area_zone: details.area_zone || pricing?.areaZone || "",
    equipment: details.equipment || pricing?.equipment || "",
    standalone: details.standalone || pricing?.standalone || "",
    combo_entertainment_app:
      details.combo_entertainment_app || pricing?.comboEntertainment?.app || "",
    combo_entertainment_box:
      details.combo_entertainment_box || pricing?.comboEntertainment?.box || "",
    combo_premium_app:
      details.combo_premium_app || pricing?.comboPremium?.app || "",
    combo_premium_box:
      details.combo_premium_box || pricing?.comboPremium?.box || "",
    domestic_bandwidth:
      details.domestic_bandwidth || pricing?.domesticBandwidth || "",
    international_bandwidth:
      details.international_bandwidth || pricing?.internationalBandwidth || "",
    ip_type: details.ip_type || pricing?.ipType || "",
  };
}

function detailsFromDraft(draft: Draft, item: ServicePackage): PackageEditDetails {
  return {
    promo: draft.promo.trim(),
    price_note: draft.price_note.trim(),
    headline: draft.headline.trim(),
    install_fee: draft.install_fee.trim(),
    features: draft.features.trim(),
    conditions: draft.conditions.trim(),
    area_zone: draft.area_zone.trim() || draft.price_note.trim(),
    equipment: draft.equipment.trim(),
    standalone: draft.standalone.trim() || draft.price.trim(),
    combo_entertainment_app: draft.combo_entertainment_app.trim(),
    combo_entertainment_box: draft.combo_entertainment_box.trim(),
    combo_premium_app: draft.combo_premium_app.trim(),
    combo_premium_box: draft.combo_premium_box.trim(),
    domestic_bandwidth: draft.domestic_bandwidth.trim(),
    international_bandwidth: draft.international_bandwidth.trim(),
    ip_type: draft.ip_type.trim(),
    custom: item.slug.startsWith("moi-") ? true : undefined,
    category: item.category === "truyen-hinh" ? "tv" : item.category,
    code: item.name,
    image_url: item.imageUrl ?? "",
  };
}

export function SectionEditor({
  category,
  title,
  publicPath,
}: SectionEditorProps) {
  const { canEdit } = useAdminAccess();
  const [items, setItems] = useState<ServicePackage[]>([]);
  const [customPackages, setCustomPackages] = useState<ServicePackage[]>([]);
  const [newSlug, setNewSlug] = useState<string | null>(null);
  const [newDraft, setNewDraft] = useState<Draft | null>(null);
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [baselines, setBaselines] = useState<Record<string, Draft>>({});
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [groupKey, setGroupKey] = useState("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingSlug, setSavingSlug] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);
  const [promos, setPromos] = useState<Record<InstallPromoLine, InstallPromo[]>>({
    wifi6: [],
    wifi7: [],
    business: [],
    tv: [],
    camera: [],
    smoke: [],
  });
  const [savingPromo, setSavingPromo] = useState<InstallPromoLine | null>(null);
  const [savedPromo, setSavedPromo] = useState<InstallPromoLine | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchPackageEdits().then(({ data, error: fetchError }) => {
      if (!mounted) return;

      const edits = new Map(
        ((data ?? []) as PackageEdit[]).map((row) => [row.slug, row])
      );
      const stored = [...edits.values()]
        .map((row) => packageFromStoredEdit(row))
        .filter((item): item is ServicePackage => item?.category === category);
      const custom = stored.filter((item) => item.slug.startsWith("moi-"));
      const catalog = stored.filter((item) => !item.slug.startsWith("moi-"));
      const next: Record<string, Draft> = {};
      for (const item of stored) {
        next[item.slug] = draftFor(item, edits.get(item.slug));
      }
      setItems(catalog);
      setCustomPackages(custom);
      setDrafts(next);
      setBaselines(next);
      setPromos({
        wifi6: (edits.get(promoSlug.wifi6)?.details?.items as InstallPromo[]) ?? [],
        wifi7: (edits.get(promoSlug.wifi7)?.details?.items as InstallPromo[]) ?? [],
        business: (edits.get(promoSlug.business)?.details?.items as InstallPromo[]) ?? [],
        tv: (edits.get(promoSlug.tv)?.details?.items as InstallPromo[]) ?? [],
        camera: (edits.get(promoSlug.camera)?.details?.items as InstallPromo[]) ?? [],
        smoke: (edits.get(promoSlug.smoke)?.details?.items as InstallPromo[]) ?? [],
      });

      if (fetchError) setError(packageEditErrorMessage(fetchError));
      setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, [category]);

  function updateDraft(slug: string, patch: Partial<Draft>) {
    setDrafts((current) => ({
      ...current,
      [slug]: { ...current[slug], ...patch },
    }));
  }

  async function onSave(item: ServicePackage, closeAfter = false) {
    const draft = drafts[item.slug];
    if (!draft) return;

    setSavingSlug(item.slug);
    setError(null);
    setSavedSlug(null);

    const { error: saveError } = await savePackageEdit({
      slug: item.slug,
      display_name: draft.display_name.trim(),
      price: draft.price.trim(),
      description: draft.description.trim(),
      details: detailsFromDraft(draft, item),
    });

    setSavingSlug(null);
    if (saveError) {
      setError(packageEditErrorMessage(saveError));
      return;
    }
    setBaselines((current) => ({ ...current, [item.slug]: draft }));
    setSavedSlug(item.slug);
    if (closeAfter) setOpenSlug(null);
  }

  function openNewPackage() {
    if (newDraft) return;
    setError(null);
    setSavedSlug(null);
    setNewSlug(`moi-${Date.now().toString(36)}`);
    setNewDraft(emptyDraft());
    setOpenSlug(null);
  }

  function closeNewPackage() {
    setNewDraft(null);
    setNewSlug(null);
  }

  async function saveNewPackage(closeAfter = false) {
    if (!newDraft || !newSlug) return;
    const name = newDraft.display_name.trim();
    const price = newDraft.price.trim();
    if (!name || !price) {
      setError("Nhập tên hiển thị và giá nổi bật.");
      return;
    }

    const item: ServicePackage = {
      ...blankPackage(category, newSlug),
      name,
      displayName: name,
      price,
      headline: newDraft.headline.trim(),
      installFee: newDraft.install_fee.trim(),
      description: newDraft.description.trim(),
    };
    setSavingSlug(newSlug);
    setError(null);
    setSavedSlug(null);
    const { error: saveError } = await savePackageEdit({
      slug: newSlug,
      display_name: name,
      price,
      description: newDraft.description.trim(),
      details: detailsFromDraft(newDraft, item),
    });
    setSavingSlug(null);
    if (saveError) {
      setError(packageEditErrorMessage(saveError));
      return;
    }

    setCustomPackages((current) => [item, ...current]);
    setDrafts((current) => ({ ...current, [newSlug]: newDraft }));
    setBaselines((current) => ({ ...current, [newSlug]: newDraft }));
    setSavedSlug(newSlug);
    setNewDraft(null);
    setNewSlug(null);
    setOpenSlug(closeAfter ? null : newSlug);
  }

  function onClose(item: ServicePackage) {
    const baseline = baselines[item.slug];
    if (baseline) {
      setDrafts((current) => ({ ...current, [item.slug]: baseline }));
    }
    setOpenSlug(null);
  }

  async function onSavePromos(line: InstallPromoLine) {
    setSavingPromo(line);
    setError(null);
    setSavedPromo(null);
    const { error: saveError } = await savePackageEdit({
      slug: promoSlug[line],
      display_name: promoLabel[line],
      price: "",
      description: "",
      source: "uu-dai",
      details: { items: promos[line] },
    });
    setSavingPromo(null);
    if (saveError) {
      setError(packageEditErrorMessage(saveError));
      return;
    }
    setSavedPromo(line);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {title} ({items.length + customPackages.length} gói)
          </h1>
          <p className="text-sm text-muted-foreground">
            Nhập tên, giá, tốc độ và thiết bị. Phí hòa mạng và quà tặng nằm ở
            mục Ưu đãi.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {canEdit ? (
            <Button
              type="button"
              onClick={openNewPackage}
              className="h-10 bg-[#ee0033] px-3 text-[17.5px] text-white hover:bg-[#d4002d]"
            >
              Thêm gói mới
            </Button>
          ) : null}
          <Button
            nativeButton={false}
            render={<Link href={publicPath} />}
            variant="outline"
            className="h-10 px-3 text-[17.5px]"
          >
            Xem trên web
          </Button>
        </div>
      </div>

      {newDraft && newSlug ? (
        <article className="rounded-xl border">
          <div className="px-4 py-3">
            <p className="font-medium">Gói mới</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Điền thông tin rồi bấm Lưu. Gói sẽ hiện trên trang {title}.
            </p>
          </div>
          <PackageFields
            item={blankPackage(category, newSlug)}
            draft={newDraft}
            saving={savingSlug === newSlug}
            saved={false}
            onChange={(patch) =>
              setNewDraft((current) => (current ? { ...current, ...patch } : current))
            }
            onSave={() => void saveNewPackage(false)}
            onSaveAndClose={() => void saveNewPackage(true)}
            onClose={closeNewPackage}
          />
        </article>
      ) : null}

      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {loading ? <Skeleton className="h-40 w-full" /> : null}

      {!loading ? (
        <PackageList
          category={category}
          items={items}
          customPackages={customPackages}
          drafts={drafts}
          groupKey={groupKey}
          query={query}
          openSlug={openSlug}
          savingSlug={savingSlug}
          savedSlug={savedSlug}
          onGroupKey={setGroupKey}
          onQuery={setQuery}
          onToggle={(slug) => setOpenSlug(openSlug === slug ? null : slug)}
          onChange={updateDraft}
          onSave={onSave}
          onClose={onClose}
        />
      ) : null}

      {category === "internet" && !loading ? (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Ưu đãi lắp đặt</h2>
          <p className="text-sm text-muted-foreground">
            Các ô này dùng chung cho mọi gói trong cùng dòng.
          </p>
          {promoEditorLines.map((line) => (
            <div key={line} className="space-y-3 rounded-xl border p-4">
              <h3 className="font-medium">{promoLabel[line]}</h3>
              <fieldset disabled={!canEdit} className="min-w-0 space-y-2 border-0 p-0">
              {promos[line].map((promo, index) => (
                <div key={promo.id} className="grid gap-2 sm:grid-cols-2">
                  <Input
                    value={promo.title}
                    onChange={(event) =>
                      setPromos((current) => ({
                        ...current,
                        [line]: current[line].map((item, itemIndex) =>
                          itemIndex === index
                            ? { ...item, title: event.target.value }
                            : item
                        ),
                      }))
                    }
                  />
                  <Input
                    value={promo.description}
                    onChange={(event) =>
                      setPromos((current) => ({
                        ...current,
                        [line]: current[line].map((item, itemIndex) =>
                          itemIndex === index
                            ? { ...item, description: event.target.value }
                            : item
                        ),
                      }))
                    }
                  />
                </div>
              ))}
              </fieldset>
              {canEdit ? (
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  disabled={savingPromo === line}
                  onClick={() => onSavePromos(line)}
                  className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
                >
                  {savingPromo === line ? "Đang lưu…" : "Lưu ưu đãi"}
                </Button>
                {savedPromo === line ? (
                  <span className="text-sm text-emerald-700">Đã lưu.</span>
                ) : null}
              </div>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function matchesQuery(item: ServicePackage, draft: Draft | undefined, query: string) {
  const keyword = query.trim().toLowerCase();
  if (!keyword) return true;
  const name = (draft?.display_name || getPackageDisplayName(item)).toLowerCase();
  return (
    name.includes(keyword) ||
    item.name.toLowerCase().includes(keyword) ||
    item.slug.toLowerCase().includes(keyword)
  );
}

function PackageList({
  category,
  items,
  customPackages,
  drafts,
  groupKey,
  query,
  openSlug,
  savingSlug,
  savedSlug,
  onGroupKey,
  onQuery,
  onToggle,
  onChange,
  onSave,
  onClose,
}: {
  category: PackageCategory;
  items: ServicePackage[];
  customPackages: ServicePackage[];
  drafts: Record<string, Draft>;
  groupKey: string;
  query: string;
  openSlug: string | null;
  savingSlug: string | null;
  savedSlug: string | null;
  onGroupKey: (key: string) => void;
  onQuery: (value: string) => void;
  onToggle: (slug: string) => void;
  onChange: (slug: string, patch: Partial<Draft>) => void;
  onSave: (item: ServicePackage, closeAfter?: boolean) => void;
  onClose: (item: ServicePackage) => void;
}) {
  const groups =
    category === "internet"
      ? [
          ...(customPackages.length > 0
            ? [{ key: "moi", label: "Gói mới", items: customPackages }]
            : []),
          { key: "catalog", label: "Gói đang có", items },
        ]
      : [{ key: "all", label: "", items: [...customPackages, ...items] }];

  const visible = groups
    .filter((group) => groupKey === "all" || group.key === groupKey)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => matchesQuery(item, drafts[item.slug], query)),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="space-y-4">
      {category === "internet" ? (
        <div className="space-y-3">
          <Input
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder="Tìm theo tên hoặc mã gói"
          />
          <div className="flex flex-wrap gap-2">
            <FilterChip
              active={groupKey === "all"}
              onClick={() => onGroupKey("all")}
            >
              Tất cả ({items.length + customPackages.length})
            </FilterChip>
            {groups.map((group) => (
              <FilterChip
                key={group.key}
                active={groupKey === group.key}
                onClick={() => onGroupKey(group.key)}
              >
                {group.label} ({group.items.length})
              </FilterChip>
            ))}
          </div>
        </div>
      ) : null}

      {visible.length === 0 ? (
        <p className="rounded-xl border p-4 text-sm text-muted-foreground">
          Không có gói khớp với bộ lọc.
        </p>
      ) : (
        visible.map((group) => (
          <section key={group.key} className="space-y-3">
            {category === "internet" ? (
              <h2 className="text-sm font-semibold tracking-tight">{group.label}</h2>
            ) : null}
            {group.items.map((item) => {
              const draft = drafts[item.slug];
              const open = openSlug === item.slug;
              return (
                <article key={item.slug} className="rounded-xl border">
                  <button
                    type="button"
                    onClick={() => onToggle(item.slug)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                  >
                    <span>
                      <span className="font-medium">
                        {draft?.display_name || getPackageDisplayName(item)}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        Mã {item.name}
                      </span>
                    </span>
                    <span className="text-sm font-medium text-[#ee0033]">
                      {draft?.price || item.price}
                    </span>
                  </button>
                  {open && draft ? (
                    <PackageFields
                      item={item}
                      draft={draft}
                      saving={savingSlug === item.slug}
                      saved={savedSlug === item.slug}
                      onChange={(patch) => onChange(item.slug, patch)}
                      onSave={() => onSave(item)}
                      onSaveAndClose={() => onSave(item, true)}
                      onClose={() => onClose(item)}
                    />
                  ) : null}
                </article>
              );
            })}
          </section>
        ))
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        active
          ? "rounded-full bg-[#ee0033] px-3 py-1.5 text-sm text-white"
          : "rounded-full border px-3 py-1.5 text-sm hover:bg-muted"
      }
    >
      {children}
    </button>
  );
}

function PackageFields({
  item,
  draft,
  saving,
  saved,
  onChange,
  onSave,
  onSaveAndClose,
  onClose,
}: {
  item: ServicePackage;
  draft: Draft;
  saving: boolean;
  saved: boolean;
  onChange: (patch: Partial<Draft>) => void;
  onSave: () => void;
  onSaveAndClose: () => void;
  onClose: () => void;
}) {
  const { canEdit } = useAdminAccess();
  const hasCombo = Boolean(
    draft.combo_entertainment_app ||
      draft.combo_entertainment_box ||
      draft.combo_premium_app ||
      draft.combo_premium_box
  );
  const hasExtra = Boolean(
    draft.ip_type || draft.domestic_bandwidth || draft.international_bandwidth
  );

  return (
    <div className="space-y-4 border-t px-4 py-4">
      <fieldset disabled={!canEdit} className="min-w-0 space-y-4 border-0 p-0">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Tên hiển thị" id={`${item.slug}-name`}>
          <Input
            id={`${item.slug}-name`}
            value={draft.display_name}
            onChange={(event) => onChange({ display_name: event.target.value })}
          />
        </Field>
        <Field label="Giá / tháng" id={`${item.slug}-price`}>
          <Input
            id={`${item.slug}-price`}
            value={draft.price}
            onChange={(event) => onChange({ price: event.target.value })}
          />
        </Field>
        <Field label="Khu vực" id={`${item.slug}-note`}>
          <Input
            id={`${item.slug}-note`}
            value={draft.price_note}
            onChange={(event) => onChange({ price_note: event.target.value })}
          />
        </Field>
        <Field label="Tốc độ hoặc hình thức" id={`${item.slug}-headline`}>
          <Input
            id={`${item.slug}-headline`}
            value={draft.headline}
            onChange={(event) => onChange({ headline: event.target.value })}
          />
        </Field>
        <Field label="Thiết bị đi kèm" id={`${item.slug}-equipment`}>
          <Input
            id={`${item.slug}-equipment`}
            value={draft.equipment}
            onChange={(event) => onChange({ equipment: event.target.value })}
          />
        </Field>
      </div>

      {hasExtra ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {draft.ip_type ? (
            <Field label="Loại IP" id={`${item.slug}-ip`}>
              <Input
                id={`${item.slug}-ip`}
                value={draft.ip_type}
                onChange={(event) => onChange({ ip_type: event.target.value })}
              />
            </Field>
          ) : null}
          {draft.domestic_bandwidth ? (
            <Field label="Băng thông trong nước" id={`${item.slug}-domestic`}>
              <Input
                id={`${item.slug}-domestic`}
                value={draft.domestic_bandwidth}
                onChange={(event) =>
                  onChange({ domestic_bandwidth: event.target.value })
                }
              />
            </Field>
          ) : null}
          {draft.international_bandwidth ? (
            <Field label="Băng thông quốc tế" id={`${item.slug}-intl`}>
              <Input
                id={`${item.slug}-intl`}
                value={draft.international_bandwidth}
                onChange={(event) =>
                  onChange({ international_bandwidth: event.target.value })
                }
              />
            </Field>
          ) : null}
        </div>
      ) : null}

      {hasCombo ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="TV Giải trí · App" id={`${item.slug}-ent-app`}>
            <Input
              id={`${item.slug}-ent-app`}
              value={draft.combo_entertainment_app}
              onChange={(event) =>
                onChange({ combo_entertainment_app: event.target.value })
              }
            />
          </Field>
          <Field label="TV Giải trí · Box" id={`${item.slug}-ent-box`}>
            <Input
              id={`${item.slug}-ent-box`}
              value={draft.combo_entertainment_box}
              onChange={(event) =>
                onChange({ combo_entertainment_box: event.target.value })
              }
            />
          </Field>
          <Field label="TV Đẳng cấp · App" id={`${item.slug}-pre-app`}>
            <Input
              id={`${item.slug}-pre-app`}
              value={draft.combo_premium_app}
              onChange={(event) =>
                onChange({ combo_premium_app: event.target.value })
              }
            />
          </Field>
          <Field label="TV Đẳng cấp · Box" id={`${item.slug}-pre-box`}>
            <Input
              id={`${item.slug}-pre-box`}
              value={draft.combo_premium_box}
              onChange={(event) =>
                onChange({ combo_premium_box: event.target.value })
              }
            />
          </Field>
        </div>
      ) : null}

      <Field label="Mô tả ngắn" id={`${item.slug}-description`}>
        <Textarea
          id={`${item.slug}-description`}
          value={draft.description}
          onChange={(event) => onChange({ description: event.target.value })}
          className="min-h-20"
        />
      </Field>
      </fieldset>
      <div className="flex flex-wrap items-center gap-2">
        {canEdit ? (
          <Button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
          >
            {saving ? "Đang lưu…" : "Lưu"}
          </Button>
        ) : null}
        {canEdit ? (
          <Button
            type="button"
            disabled={saving}
            onClick={onSaveAndClose}
            variant="outline"
          >
            Lưu và đóng
          </Button>
        ) : null}
        <Button type="button" disabled={saving} onClick={onClose} variant="ghost">
          Đóng
        </Button>
        {saved ? <span className="text-sm text-emerald-700">Đã lưu.</span> : null}
      </div>
    </div>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}

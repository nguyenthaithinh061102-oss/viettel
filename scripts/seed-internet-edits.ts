import { writeFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { getInstallPromosByLine, packages } from "../src/lib/content";
import { toPackageEdit, type PackageEdit } from "../src/lib/package-edits";

const promoLabels = {
  wifi6: "Ưu đãi lắp đặt Wi-Fi 6",
  wifi7: "Ưu đãi lắp đặt Wi-Fi 7",
  business: "Ghi chú doanh nghiệp",
} as const;

function internetRows(): PackageEdit[] {
  const packagesRows = packages
    .filter((item) => item.category === "internet")
    .map(toPackageEdit);

  const promoRows = (Object.keys(promoLabels) as Array<keyof typeof promoLabels>).map(
    (line) => ({
      slug: `__promo_${line}`,
      display_name: promoLabels[line],
      price: "",
      description: "",
      details: { items: getInstallPromosByLine(line) },
    })
  );

  return [...packagesRows, ...promoRows];
}

function sqlLiteral(value: string) {
  return `'${value.replaceAll("'", "''")}'`;
}

function toSql(rows: PackageEdit[]) {
  const values = rows
    .map((row) => {
      const details = JSON.stringify(row.details).replaceAll("'", "''");
      return `  (${sqlLiteral(row.slug)}, ${sqlLiteral(row.display_name)}, ${sqlLiteral(row.price)}, ${sqlLiteral(row.description)}, '${details}'::jsonb)`;
    })
    .join(",\n");

  return `-- Seed the Internet packages already shown on the site.
insert into public.package_edits (slug, display_name, price, description, details)
values
${values}
on conflict (slug) do update set
  display_name = excluded.display_name,
  price = excluded.price,
  description = excluded.description,
  details = excluded.details,
  updated_at = now();
`;
}

async function main() {
  const rows = internetRows();
  const sqlPath = "supabase/migrations/007_seed_internet.sql";
  writeFileSync(sqlPath, toSql(rows), "utf8");
  console.log(`Wrote ${rows.length} rows to ${sqlPath}`);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    console.log("Missing Supabase env, skipped remote insert.");
    return;
  }

  const supabase = createClient(url, key);
  const { error } = await supabase.from("package_edits").upsert(
    rows.map((row) => ({
      ...row,
      updated_at: new Date().toISOString(),
    }))
  );

  if (error) {
    console.log(`Remote insert failed: ${error.code ?? ""} ${error.message}`);
    return;
  }

  console.log(`Inserted ${rows.length} rows into package_edits.`);
}

main();

/* Amounts in the rate sheets are stored in thousands of dong.
   Keep service fees and the monthly tariff separate. */

export type PlanState = {
  group: string;
  zone: string;
  tv: number;
  gb: number;
  ip: string;
  term: number;
  index: number;
};

export type PlanRow = {
  code: string;
  month: number;
  fee: number;
  where: string;
  caption: string;
  desc: string;
  extra: string;
  area: string;
  title: string;
  speed?: string;
  mesh?: number;
  shortName?: string;
  featured?: boolean;
};

export type Quote = PlanRow & {
  term: number;
  prepaid: number;
  due: number;
  months: number;
};

const net = [
  ["NETVT01", "300 Mbps", 0, "Phòng trọ, căn hộ nhỏ", 195, 235],
  ["NETVT2", "500 Mbps – 1 Gbps", 0, "Gia đình dùng nhiều thiết bị", 240, 265],
  ["MESHVT1", "300 Mbps", 1, "Nhà nhiều phòng", 210, 255],
  ["MESHVT2", "500 Mbps – 1 Gbps", 2, "Nhà nhiều tầng", 245, 289],
  ["MESHVT3", "500 Mbps – 1 Gbps", 3, "Nhà rộng, quán cà phê, dãy trọ", 299, 359],
] as const;

const featuredPlans = new Set(["NETVT01", "MESHVT2"]);

const tv = [
  ["Giải trí · App", 25],
  ["Giải trí · Box", 50],
  ["Đẳng cấp · App", 50],
  ["Đẳng cấp · Box", 80],
] as const;

const cameras = [
  ["NETCB4_T", 205, false, "32 tỉnh và ngoại thành Hà Nội, TP.HCM"],
  ["MESHCB4_T", 220, true, "32 tỉnh và ngoại thành Hà Nội, TP.HCM"],
  ["NETCB4_H", 245, false, "Nội thành Hà Nội"],
  ["MESHCB4_H", 265, true, "Nội thành Hà Nội và TP.HCM"],
] as const;

const wifi7 = [
  ["GIGA1", 1, 0, 0, 279],
  ["GIGA2", 1, 1, 0, 309],
  ["GIGA3", 1, 2, 0, 324],
  ["GIGA4", 1, 3, 0, 339],
  ["GigaPro1", 1, 0, 5, 500],
  ["GigaVip1", 1, 0, 15, 1300],
  ["GIGA6", 2, 1, 0, 485],
  ["GIGA7", 2, 2, 0, 500],
  ["GIGA8", 2, 3, 0, 515],
  ["GigaPro2", 2, 0, 10, 800],
  ["GigaVip2", 2, 0, 20, 2400],
] as const;

const company = [
  ["PRO1", 400, 2, "1 thiết bị", 350],
  ["PRO2", 500, 5, "1 thiết bị", 500],
  ["MESHPRO1", 400, 2, "2 thiết bị", 400],
  ["MESHPRO1", 500, 5, "3 thiết bị", 600],
  ["VIP200", 200, 5, "1 IP tĩnh", 800],
  ["VIP500", 500, 10, "1 IP tĩnh", 1900],
  ["VIP600", 600, 30, "IP tĩnh + khối 4 IP", 6600],
  ["F200N", 300, 4, "1 IP WAN tĩnh", 1100],
  ["F200PLUS", 300, 12, "1 IP WAN tĩnh", 4400],
  ["F300BASIC", 500, 22, "1 IP WAN + 1 khối IP /30", 7700],
  ["F300PLUS", 500, 30, "1 IP WAN + 2 khối IP /30", 9900],
  ["F500BASIC", 600, 40, "1 IP WAN + 2 khối IP /30", 13200],
  ["F500PLUS", 600, 50, "1 IP WAN + 2 khối IP /30", 17600],
  ["F1000PLUS", 1000, 100, "1 IP WAN + 2 khối IP /30", 25000],
] as const;

const regionNames = {
  outer: "Xã · Ngoại thành",
  inner: "Phường · Nội thành",
} as const;

const equipment = (version: number, mesh: number) =>
  "Modem WiFi " + version + (mesh ? " + " + mesh + " Mesh" : "");

export const money = (n: number) => n.toLocaleString("vi-VN") + "đ";

export const start = (): PlanState => ({
  group: "net",
  zone: "outer",
  tv: 0,
  gb: 1,
  ip: "dynamic",
  term: 0,
  index: 0,
});

export const home = (s: PlanState) => s.group === "net" || s.group === "tv";

export function rows(s: PlanState): PlanRow[] {
  if (home(s)) {
    return net.map(([id, speed, mesh, use, outer, inner]) => {
      const high = s.zone === "inner";
      const video = s.group === "tv";
      const code = id + (high ? "_H" : "_T");
      const device = equipment(6, mesh);
      const extra = video ? "TV " + tv[s.tv][0] : "";
      const month = ((high ? inner : outer) + (video ? tv[s.tv][1] : 0)) * 1000;
      return {
        code,
        month,
        speed,
        mesh,
        shortName: id === "NETVT01" ? "NETVT1" : id,
        featured: !video && featuredPlans.has(id),
        title: speed + (mesh ? " + " + mesh + " Mesh" : ""),
        caption: use,
        where: regionNames[s.zone as keyof typeof regionNames],
        desc: [speed, device, extra].filter(Boolean).join(" · "),
        extra,
        fee: 299000,
        area: s.zone,
      };
    });
  }
  if (s.group === "camera") {
    return cameras.map(([code, k, mesh, where]) => ({
      code,
      title: mesh ? "WiFi Mesh + Camera" : "WiFi + Camera",
      month: k * 1000,
      fee: 300000,
      where,
      caption: where,
      desc:
        (mesh ? "WiFi Mesh" : "WiFi") +
        " · Tặng 1 camera trong nhà hoặc ngoài trời",
      extra:
        "Miễn phí lưu trữ Cloud 1 ngày trong suốt thời gian dùng Internet.",
      area: code.endsWith("_T") ? "camera_T" : "camera_H",
    }));
  }
  if (s.group === "wifi7") {
    return wifi7
      .filter((p) => p[1] === s.gb)
      .map(([code, gb, mesh, intl, k]) => {
        const ip = code.startsWith("GigaVip") ? "IP tĩnh" : "IP động";
        const cap = intl
          ? "Quốc tế tối thiểu " + intl + " Mbps"
          : "Không cam kết tốc độ quốc tế";
        return {
          code,
          month: k * 1000,
          fee: 299000,
          area: "wifi7",
          title: code,
          caption: equipment(7, mesh) + " · " + ip,
          where: gb + " Gbps · " + ip,
          desc: equipment(7, mesh) + " · " + cap,
          extra:
            "Không đặt cọc, không yêu cầu trả trước nhiều tháng.",
        };
      });
  }
  return company
    .filter((_, i) => (s.ip === "dynamic" ? i < 4 : i >= 4))
    .map(([code, local, intl, gear, k]) => {
      const speed =
        local + " Mbps" + (s.ip === "dynamic" ? " đến 1 Gbps" : "");
      const cap = "Quốc tế " + intl + " Mbps";
      return {
        code,
        title: code + " · " + speed,
        caption: gear + " · " + cap,
        month: k * 1000,
        fee: 300000,
        where:
          s.ip === "dynamic"
            ? "Doanh nghiệp · IP động"
            : "Doanh nghiệp · IP tĩnh",
        area: "business",
        desc: speed + " trong nước · " + cap + " · " + gear,
        extra: "",
      };
    });
}

export function quote(s: PlanState): Quote {
  const plan = rows(s)[s.index];
  const term = home(s) && [6, 12].includes(s.term) ? s.term : 0;
  const fee = term === 12 ? 100000 : term === 6 ? 200000 : plan.fee;
  const prepaid = term * plan.month;
  return {
    ...plan,
    fee,
    term,
    prepaid,
    due: fee + prepaid,
    months: term === 12 ? 13 : term,
  };
}

export function message(q: Quote) {
  const first = q.term
    ? "Mình muốn trả trước " +
      q.term +
      " tháng" +
      (q.term === 12 ? " và được tặng 1 tháng" : "") +
      ", tổng lần đầu " +
      money(q.due) +
      " gồm phí hòa mạng " +
      money(q.fee) +
      "."
    : "Lúc lắp mình chỉ đóng phí hòa mạng " +
      money(q.fee) +
      (q.fee === 299000 ? " sau voucher online" : "") +
      ", từ tháng sau mới đóng cước đúng không ạ?";
  return (
    "Chào anh/chị, mình muốn hỏi gói " +
    q.code +
    " (" +
    q.where +
    ", " +
    q.desc +
    "), cước " +
    money(q.month) +
    "/tháng. " +
    first +
    " Nhờ kiểm tra giúp lịch lắp sớm nhất. Địa chỉ của mình là …"
  );
}

export const WifiRates = {
  rows,
  quote,
  money,
  start,
  message,
  home,
  tv,
  regionNames,
};

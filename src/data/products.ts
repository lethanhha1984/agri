export type Product = {
  slug: string;
  category: "rice" | "fruit" | "vegetable" | "dried";
  name: { vi: string; en: string };
  short: { vi: string; en: string };
  description: { vi: string; en: string };
  price: number; // VND per unit
  unit: { vi: string; en: string };
  image: string;
  certifications: string[];
  origin: { vi: string; en: string };
};

export const products: Product[] = [
  {
    slug: "gao-st25-huu-co",
    category: "rice",
    name: { vi: "Gạo ST25 hữu cơ", en: "Organic ST25 Rice" },
    short: {
      vi: "Gạo ngon nhất thế giới, canh tác hữu cơ tại Sóc Trăng",
      en: "World's best rice, organically grown in Soc Trang",
    },
    description: {
      vi: "Gạo ST25 được trồng theo quy trình hữu cơ nghiêm ngặt, không sử dụng thuốc trừ sâu hóa học. Hạt gạo dài, trắng trong, cơm dẻo thơm tự nhiên.",
      en: "ST25 rice grown under strict organic standards without chemical pesticides. Long, translucent grains with naturally fragrant, soft texture when cooked.",
    },
    price: 32000,
    unit: { vi: "kg", en: "kg" },
    image: "/images/products/rice-st25.svg",
    certifications: ["VietGAP", "Organic"],
    origin: { vi: "Sóc Trăng", en: "Soc Trang" },
  },
  {
    slug: "xoai-cat-chu-vietgap",
    category: "fruit",
    name: { vi: "Xoài cát Chu VietGAP", en: "VietGAP Cat Chu Mango" },
    short: {
      vi: "Xoài cát Chu chín tự nhiên, ngọt thanh, giàu vitamin",
      en: "Naturally ripened Cat Chu mango, sweet and rich in vitamins",
    },
    description: {
      vi: "Xoài cát Chu được trồng theo chuẩn VietGAP tại Đồng Tháp, thu hoạch đúng độ chín, thịt vàng óng, vị ngọt thanh đặc trưng.",
      en: "Cat Chu mango grown to VietGAP standard in Dong Thap, harvested at optimal ripeness with golden flesh and signature sweet flavor.",
    },
    price: 45000,
    unit: { vi: "kg", en: "kg" },
    image: "/images/products/mango.svg",
    certifications: ["VietGAP"],
    origin: { vi: "Đồng Tháp", en: "Dong Thap" },
  },
  {
    slug: "rau-cai-ngot-thuy-canh",
    category: "vegetable",
    name: { vi: "Rau cải ngọt thủy canh", en: "Hydroponic Sweet Mustard Greens" },
    short: {
      vi: "Rau sạch trồng thủy canh, thu hoạch trong ngày",
      en: "Clean hydroponic greens, harvested same day",
    },
    description: {
      vi: "Rau cải ngọt trồng theo mô hình thủy canh khép kín, không đất, không thuốc bảo vệ thực vật, đảm bảo an toàn tuyệt đối.",
      en: "Sweet mustard greens grown in a closed hydroponic system, soil-free and pesticide-free for absolute safety.",
    },
    price: 28000,
    unit: { vi: "kg", en: "kg" },
    image: "/images/products/greens.svg",
    certifications: ["GlobalG.A.P"],
    origin: { vi: "Đà Lạt", en: "Da Lat" },
  },
  {
    slug: "thanh-long-ruot-do",
    category: "fruit",
    name: { vi: "Thanh long ruột đỏ", en: "Red Dragon Fruit" },
    short: {
      vi: "Thanh long ruột đỏ giàu chất xơ và chất chống oxy hóa",
      en: "Red dragon fruit rich in fiber and antioxidants",
    },
    description: {
      vi: "Trồng theo tiêu chuẩn GlobalG.A.P tại Long An, quả to, ruột đỏ tím, vị ngọt đậm, giàu vitamin C.",
      en: "Grown to GlobalG.A.P standard in Long An, large fruit with deep red-purple flesh, rich sweetness and vitamin C.",
    },
    price: 38000,
    unit: { vi: "kg", en: "kg" },
    image: "/images/products/dragonfruit.svg",
    certifications: ["GlobalG.A.P"],
    origin: { vi: "Long An", en: "Long An" },
  },
  {
    slug: "ca-phe-robusta-rang-mac",
    category: "dried",
    name: { vi: "Cà phê Robusta rang mộc", en: "Roasted Robusta Coffee" },
    short: {
      vi: "Cà phê nguyên chất từ nông trại Tây Nguyên",
      en: "Pure coffee from Central Highlands farms",
    },
    description: {
      vi: "Hạt cà phê Robusta được rang mộc theo phương pháp truyền thống, giữ nguyên hương vị đậm đà tự nhiên, không pha trộn phụ gia.",
      en: "Robusta beans roasted using traditional methods, preserving natural bold flavor with no additives.",
    },
    price: 120000,
    unit: { vi: "kg", en: "kg" },
    image: "/images/products/coffee.svg",
    certifications: ["UTZ"],
    origin: { vi: "Đắk Lắk", en: "Dak Lak" },
  },
  {
    slug: "mat-ong-rung-nguyen-chat",
    category: "dried",
    name: { vi: "Mật ong rừng nguyên chất", en: "Pure Wild Forest Honey" },
    short: {
      vi: "Mật ong rừng nguyên chất, thu hoạch tự nhiên",
      en: "Pure wild honey, naturally harvested",
    },
    description: {
      vi: "Mật ong được thu hoạch từ những cánh rừng nguyên sinh, không qua xử lý nhiệt, giữ nguyên enzyme và dưỡng chất tự nhiên.",
      en: "Honey harvested from primary forests, never heat-processed, preserving natural enzymes and nutrients.",
    },
    price: 250000,
    unit: { vi: "lít", en: "liter" },
    image: "/images/products/honey.svg",
    certifications: ["Organic"],
    origin: { vi: "Gia Lai", en: "Gia Lai" },
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

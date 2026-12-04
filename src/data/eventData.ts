// 外部連結與官方表單
export const REGISTRATION_URL =
  "https://docs.google.com/forms/d/1pV3JRWR1VF0grXSnMURSD6RUXyooklGbZhrUU8SW9fA/viewform";

export const PAST_SITE_URL = "https://aiscuclub.github.io/NEXTWAVE/";

const BASE = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const RULES_PDF_URL = `${BASE}NextWave_AI法創黑客松_簡章.pdf`;
export const PROPOSAL_HTML_URL = `${BASE}proposal.html`;
export const PROPOSAL_ODT_URL = `${BASE}2026年NextWave競賽提案書.odt`;

// 決賽入選名單（隊伍名稱與作品名稱）
export interface Finalist {
  team: string;
  project: string;
}

export const FINALISTS: Finalist[] = [
  { team: "逼寶隊", project: "事故沙盤" },
  { team: "權哥", project: "勞權雷達：AI 打工族勞基法健檢" },
  { team: "先說好", project: "交代 Handover" },
  { team: "法碼", project: "法碼：車禍和解的判決行情" },
  { team: "對過了嗎？", project: "對過了嗎：AI 書狀引用原文核對" },
  { team: "兩小無猜", project: "這次換你判：AI 國民法官預演室與選任初篩系統" },
  { team: "高師已讀不匯", project: "租安心 RentSafe" },
  { team: "Ctrl+S", project: "公審前一秒 Before You Post" },
  { team: "Equi Tech平權智造", project: "「勞」不可破：強迫勞動防護網" },
  { team: "法現問題", project: "法現問題：AI 書狀引用查證系統" },
  { team: "NYCU LexLab（國立陽明交通大學）", project: "LawPocket 口袋法務" },
  { team: "Lawgic", project: "PatentMind" },
  { team: "法有所依", project: "RightStart 青年勞權行動導航" },
  { team: "哆啦AI夢", project: "專利任意門" },
  { team: "Lawgic", project: "捐前查一下" },
];

// 備取名單（依備取順位 1～5 排列）
export const ALTERNATES: Finalist[] = [
  { team: "Nox Orbital Advisory", project: "學權羅盤" },
  { team: "私事Law視", project: "LawMap 人生法律地圖" },
  { team: "最後的傳說", project: "憑什麼：生活證據演練與可查證判決 AI" },
  { team: "反證室 CounterProof Lab", project: "VerdictLens 判讀鏡：結合裁判經驗記憶與多代理人反證的判決理由比較系統" },
  { team: "法力無編", project: "20 日不慌：AI 支付命令法律行動導航平台" },
];

// 2025 精彩回顧照片清單 (共 19 張優化代表照片)
export interface RetrospectivePhoto {
  id: number;
  filename: string;
  src: string;
  alt: string;
}

export const RETROSPECTIVE_PHOTOS: RetrospectivePhoto[] = Array.from(
  { length: 19 },
  (_, i) => {
    const numStr = String(i + 1).padStart(2, "0");
    return {
      id: i + 1,
      filename: `photo-${numStr}.jpg`,
      src: `${BASE}retrospective2025/photo-${numStr}.jpg`,
      alt: `NextWave 2025 活動精彩回顧 ${i + 1}`,
    };
  }
);

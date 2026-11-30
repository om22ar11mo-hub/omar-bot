export type PlatformId = "qureo-python" | "qureo-js" | "sprix";

export type PlatformDefinition = {
  id: PlatformId;
  name: string;
  subject: string;
  description: string;
  phase: number;
};

export const PLATFORMS: PlatformDefinition[] = [
  {
    id: "qureo-python",
    name: "QUREO Python",
    subject: "برمجة",
    description: "فهم تمارين بايثون، اختبار الحل، وشرح خطواته.",
    phase: 3,
  },
  {
    id: "qureo-js",
    name: "QUREO JavaScript",
    subject: "برمجة",
    description: "تحليل تمارين جافاسكربت وتصحيح الأخطاء بالشرح.",
    phase: 3,
  },
  {
    id: "sprix",
    name: "SPRIX",
    subject: "ثقافة مالية",
    description: "فهم أسئلة الثقافة المالية وتفسير الإجابة.",
    phase: 4,
  },
];
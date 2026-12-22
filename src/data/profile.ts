export type Locale = "zh" | "en";

export const site = {
  url: "https://fyapeng.com",
  domain: "fyapeng.com"
};

export const advisorUrl = "http://ie.cssn.cn/kygz/zaizhixuezhe/202510/t20251028_5921239.shtml";

export const profile = {
  identity: {
    chineseName: "付亚鹏",
    englishName: "Yapeng Fu"
  },
  email: "i@fyapeng.com",
  gmail: "ypfu.ee@gmail.com",
  photo: { src: "/images/profile/bio.webp", width: 640, height: 960 },
  zh: {
    role: "中国社会科学院大学经济学博士研究生",
    researchFields: ["健康经济学", "实证产业组织", "公共经济学"],
    seoDescription:
      "付亚鹏（Yapeng Fu），中国社会科学院大学经济学院博士研究生，研究领域为健康经济学、实证产业组织与公共经济学，重点关注医疗保险与医疗服务市场的组织与规制。"
  },
  en: {
    role: "Ph.D. Student in Economics, University of Chinese Academy of Social Sciences",
    researchFields: ["Health economics", "Empirical industrial organization", "Public economics"],
    seoDescription:
      "Yapeng Fu (付亚鹏) is a Ph.D. student in Economics at the University of Chinese Academy of Social Sciences, working in health economics, empirical industrial organization, and public economics, with a focus on the organization and regulation of health insurance and healthcare markets."
  }
} as const;

export const publication = {
  journal: "Journal of Management World",
  issue: "2026(3), 141–155",
  talks: ["2nd Camphor Social Security Forum (June 2024)", "8th Annual Meeting of the China Labor Economists Forum (July 2024)"],
  language: "zh",
  doi: "https://link.cnki.net/doi/10.19744/j.cnki.11-1235/f.2026.0040",
  wechat: "https://mp.weixin.qq.com/s/nJC7JVAfS7oIsPJu7niPKg",
  presentations: ["2024年第二届香樟社会保障论坛", "2024年第八届中国劳动经济学者论坛年会"],
  zh: {
    title: "医保支付改革、道德风险与医疗控费",
    authors: [
      { name: "付亚鹏", me: true },
      { name: "倪晨旭" },
      { name: "丛正龙", url: "https://www.zhenglongcong.com/", corresponding: true },
      { name: "王震" }
    ],
    venue: "《管理世界》，2026 年第 3 期，141–155 页",
    abstract:
      "医保制度中的起付线等非线性成本分担规则可能与供给侧医保支付方式改革产生复杂交互，从而影响医疗控费的效果与可持续性。本文基于2015~2019年全国医保结算微观数据，采用群聚—双重差分（Bunching-DID）方法，系统评估医保按疾病诊断组付费（Diagnosis Related Groups，DRG）与按病种分值付费（Diagnosis-Intervention Packet，DIP）改革对医疗费用与个人负担的影响，并重点考察起付线附近的策略性费用调整（道德风险）及其对改革绩效的干扰。研究发现：第一，起付线显著诱导费用在门槛右侧群聚，约5.7%的就诊费用被策略性推高至起付线以上，使相关样本的人均医疗总费用上升14.3%，而患者自付费用未显著下降，表明医患双方共同作用下存在道德风险；第二，在考虑行为反应异质性后，DRG/DIP改革的控费效应呈现明显分布依赖：起付线附近患者的自付负担不降反升，且医疗机构出现一定的病例选择迹象；第三，相较于DRG，DIP在抑制门槛附近的策略性费用调整方面更为有效。本文将供给侧支付改革与需求侧非线性激励纳入统一分析框架，揭示了制度拐点对政策评估的潜在干扰机制，为优化医疗控费政策工具组合提供方法论启示与经验证据。"
  },
  en: {
    title: "Health Insurance Payment Reform, Moral Hazard, and Medical Cost Containment",
    authors: [
      { name: "Yapeng Fu", me: true },
      { name: "Chenxu Ni" },
      { name: "Zhenglong Cong", url: "https://www.zhenglongcong.com/", corresponding: true },
      { name: "Zhen Wang" }
    ],
    venue: "Journal of Management World (管理世界), 2026(3): 141–155",
    abstract:
      "Nonlinear cost-sharing rules such as deductibles in medical insurance systems may have complex interactions with supply-side payment reforms, thereby affecting the effectiveness and sustainability of healthcare cost containment. Using nationwide micro-level medical insurance settlement data from 2015 to 2019, this study employs the Bunching-DID method and systematically evaluates the impact of Diagnosis Related Groups (DRG) and Diagnosis-Intervention Packet (DIP) payment reforms on medical expenditures and individual out-of-pocket costs. It specifically examines strategic cost adjustments near deductible thresholds (moral hazard) and their interference with reform performance. The findings are as follows. First, deductibles significantly induce cost bunching to the right of the threshold. Approximately 5.7% of treatment costs are strategically increased above the deductible, increasing per-patient total medical expenditures by 14.3% in the affected samples. Patient out-of-pocket costs show no significant reduction, indicating moral hazard driven by joint actions of providers and patients. Second, after accounting for behavioral response heterogeneity, the cost-containment effects of DRG/DIP reforms exhibit distributional dependence: out-of-pocket burdens increase rather than decrease for patients near the deductible threshold, alongside signs of patient selection by healthcare institutions. Third, compared to DRG, DIP proves more effective in curbing strategic fee adjustments near the threshold. This study integrates supply-side payment reforms with demand-side nonlinear incentives into a unified analytical framework, revealing the potential interference mechanism of institutional thresholds in policy evaluation. This study provides methodological insights and empirical evidence for optimizing the policy mix of healthcare cost control policies."
  }
} as const;

const mingwei = { name: { zh: "付明卫", en: "Mingwei Fu" }, url: advisorUrl, corresponding: true };
const me = { name: { zh: "付亚鹏", en: "Yapeng Fu" }, me: true };

const qinghong = {
  name: { zh: "何庆红", en: "Qinghong He" },
  url: "http://ie.cssn.cn/kygz/zaizhixuezhe/202510/t20251028_5921172.shtml"
};
const dengqing = { name: { zh: "韩登清", en: "Dengqing Han" } };
const mingweiCoauthor = { name: mingwei.name, url: mingwei.url };

export const workInProgress = [
  {
    id: "ratio-regulation",
    title: { zh: "比值型规制：来自公立医院药占比考核的证据", en: "Ratio-Based Regulation: Evidence from Drug Expenditure Targets in Chinese Public Hospitals" },
    authors: [qinghong, me, mingweiCoauthor]
  },
  {
    id: "did-pilots",
    title: { zh: "择优试点中的双重差分法与平行趋势", en: "Difference-in-Differences and Parallel Trends under Selective Policy Pilots" },
    authors: [me]
  },
  {
    id: "hospital-tiers",
    title: { zh: "行政级别标签、属性补贴与分级诊疗的效率", en: "Hospital Tiers, Attribute-Based Subsidies, and the Allocation of Medical Care" },
    authors: [me, qinghong, mingweiCoauthor]
  },
  {
    id: "vehicle-taxation",
    title: { zh: "汽车电动化、道路安全与最优税制设计", en: "Vehicle Electrification, Road Safety, and Optimal Taxation" },
    authors: [me, dengqing]
  }
] as const;

// Add a public URL here only after a working paper is released.
export const publicPaperLinks: Partial<Record<"wp-variation" | "wp-abp", string>> = {};

export const workingPapers = [
  {
    language: "zh",
    id: "wp-variation",
    title: { zh: "医疗诊断差异的效率含义", en: "The Efficiency Implications of Variation in Medical Diagnosis" },
    previous: { zh: "医疗实践差异的效率含义", en: "The Efficiency Implications of Medical Practice Variation" },
    authors: [me, mingwei],
    date: { zh: "2026 年 12 月", en: "December 2026" },
    abstract: {
      en: "Differences in testing rates across physicians are often taken as evidence of waste. Their implications for efficiency depend on what drives them. We use inpatient records and follow-up data on delayed diagnoses from predominantly nonsurgical departments at a large tertiary hospital in China to estimate a Bayesian model of decision-making in two-tier medical teams. Using a common feasible optimum as a benchmark, we compare the sources of variation in testing rates with the sources of allocative inefficiency. Patient assignment explains most of the variation in testing rates but accounts for little welfare loss. Losses arise from a hospital-wide testing threshold that is too low and from gaps in diagnostic ability across teams. Excess testing is particularly common when the cause of symptoms remains unknown. At this stage, attending physicians largely determine the precision of diagnostic signals. Senior physicians set testing thresholds across case types and play the leading role in interpreting evidence when evaluating interventions for patients with confirmed diagnoses. Reducing variation in practice styles alone does little to improve efficiency. The results point to adjusting testing thresholds to clinical uncertainty and improving diagnostic skills at specific stages of care.",
      zh: "医生之间的诊疗强度离散常被视作资源浪费，但其效率含义取决于差异来自何处。我们依托中国大型三级甲等医院非手术主导科室住院病历与延迟检出追踪，构建两级团队贝叶斯决策模型，在统一的可行最优基准下同步对照检查率方差与配置低效的来源。研究发现，患者分派主导了临床检查率方差，却几乎不造成社会效率损失；真正损耗福利的是全院检查门槛偏宽以及部分团队诊断能力落后，其中症状待查阶段的过度检查尤为集中。住院医疗组内部存在清晰的科层分工：一线主治掌握症状待查阶段的诊断信号精度，主任则在各类病例中主导检查门槛并在确诊病例干预评估中起主要判读作用。仅靠压缩风格离散无力改善效率，唯有依循临床不确定性校准总体门槛并分环节提升能力，才能兼顾质量与控费。"
    },
  },
  {
    language: "zh",
    id: "wp-abp",

    title: { zh: "按属性付费：来自医保支付改革的证据", en: "Attribute-Based Payment: Evidence from Provider Payment Reform" },
    authors: [me, mingwei],
    date: { zh: "2026 年 11 月", en: "November 2026" },
    abstract: {
      en: "Case-based payment systems often set rates using attributes that providers choose. We study a local reform that introduced treatment type into case classification. We compare payment based on these attributes with a uniform rate. Some patients who would otherwise have received conservative care underwent procedures instead. Only 17% of the increase in procedure use was directly attributable to the additional payment for procedures. Holding insurer spending fixed, the gain in patient net benefit was similar in magnitude to the decline in hospital net benefit. The main effect was therefore a redistribution between hospitals and patients.",
      zh: "医保按病种付费根据病例属性确定支付标准，但部分病例属性由服务供给方而非患者选择。我们建立按属性付费的概念框架，利用一次将治疗方式纳入病例分组的地方改革，研究按属性付费相对于统一付费的福利后果。按属性付费改变了治疗方式的配置，使部分原本接受保守治疗的患者转向操作治疗，但仅有17%的增幅直接来自对操作治疗的额外补偿。在医保支出不变的条件下，患者净收益的提高与医院净收益的下降幅度接近，按属性付费的福利效应主要体现为患者与医院之间的再分配。这为评估医保支付改革提供了理论依据与分析框架。"
    },
    showPresentations: false,
    presentations: [
      { venue: "2025 年第十一届中国组织经济学研讨会", en: "11th China Conference on Organizational Economics (May 2025)", title: "分解过度医疗：道德风险与说服误导" },
      { venue: "2025 年第八届中国健康经济学论坛", en: "8th China Health Economics Forum (October 2025)", title: "为“标准”付费：医保支付方式改革与供给方诱导需求" }
    ]
  }
] as const;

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
  github: "https://github.com/fyapeng",
  photo: { src: "/images/profile/bio.webp", width: 640, height: 960 },
  // Add Google Scholar / ORCID profile URLs here once they exist.
  sameAs: ["https://github.com/fyapeng"],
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

export const workingPapers = [
  {
    id: "wp-variation",
    title: { zh: "医疗实践差异的效率含义", en: "The Efficiency Implications of Medical Practice Variation" },
    authors: [me, mingwei],
    date: { zh: "2026 年 10 月", en: "October 2026" },
    abstract: {
      zh: "医疗实践差异的效率含义取决于其来源。我们利用一家三级医院的病案与医生组合，建立两层医生共同决定检查的模型，区分病人构成、诊断能力、检查偏好与风险信念，并比较统一标准与调整检查强度的效果。研究发现，不确定病例的医生差异较多来自检查偏好，主任的影响更大，相近疾病内的边际结果与共同临界概率的预测相符，统一风格在固定检查量下增加的检出较少。压缩医生之间的差异与调整检查的整体水平具有不同的效率含义，政策选择取决于边际检查的净收益。"
    }
  },
  {
    id: "wp-abp",
    title: { zh: "按属性付费：来自医保支付改革的证据", en: "Attribute-Based Payment: Evidence from Provider Payment Reform" },
    authors: [me, mingwei],
    date: { zh: "2026 年 11 月", en: "November 2026" },
    abstract: {
      zh: "医保按病种付费根据病例属性确定支付标准，但部分病例属性由服务供给方而非患者选择。我们建立按属性付费的概念框架，利用一次将治疗方式纳入病例分组的地方改革，研究按属性付费相对于统一付费的福利后果。按属性付费改变了治疗方式的配置，使部分原本接受保守治疗的患者转向操作治疗，但仅有17%的增幅直接来自对操作治疗的额外补偿。在医保支出不变的条件下，患者净收益的提高与医院净收益的下降幅度接近，按属性付费的福利效应主要体现为患者与医院之间的再分配。这为评估医保支付改革提供了理论依据与分析框架。"
    },
    presentations: [
      { venue: "2025年第十一届中国组织经济学研讨会", title: "分解过度医疗：道德风险与说服误导" },
      { venue: "2025年第八届中国健康经济学论坛", title: "为“标准”付费：医保支付方式改革与供给方诱导需求" }
    ]
  }
] as const;

// Homepage research highlights: headline-style titles and one-line blurbs written for the site,
// grounded in each paper's discussion of the figure (numbers checked against the papers).
export const highlights = [
  {
    title: "医保按治疗方式分组后，操作更多，两类病例的平均费用都降了",
    text: "试点公告后，支付分组细化较多的病种，操作比例上升得更快。与此同时，有操作和无操作的住院病例，各自的平均费用都下降了。",
    figure: "/images/research/abp-treatment-spending.png",
    width: 1351,
    height: 653,
    figureAlt: "试点公告前后，按病种分组细化程度比较操作率，并按是否接受操作比较住院费用的季度变化",
    paper: "按属性付费：来自医保支付改革的证据",
    source: "工作论文，2026 年 11 月，图 2",
    anchor: "/research/#wp-abp"
  },
  {
    title: "差别付费和控费收紧，对患者净收益的作用相反",
    text: "模型估计显示，单看不同治疗之间的支付差，患者净收益每次住院增加约 204 元。计入同期控费收紧后，改革的合计效应是每次住院净收益减少约 294 元。",
    figure: "/images/research/abp-patient-benefit.png",
    width: 1260,
    height: 630,
    figureAlt: "模型估计的例均患者净收益变化。支付变化增加 204 元，控费收紧减少 497 元，合计减少 294 元。误差线为 95% 可信区间",
    paper: "按属性付费：来自医保支付改革的证据",
    source: "据工作论文（2026 年 11 月）图 6(c)、表 A20 绘制",
    anchor: "/research/#wp-abp"
  },
  {
    title: "控费改革后，有的病人花得少了，有的反而更多",
    text: "医保有一条“起付线”，看病花费超过它才开始报销。DRG/DIP 改革后，花费刚过这条线的病人总费用降了，差一点到线的病人总费用反而涨了。",
    figure: "/images/research/drg-dip-threshold-event.png",
    width: 3207,
    height: 1536,
    figureAlt: "DRG/DIP 改革前后，起付线附近塌陷区间与群聚区间样本人均总费用的事件研究估计",
    paper: "医保支付改革、道德风险与医疗控费",
    source: "《管理世界》2026 年第 3 期，图 5",
    anchor: "/research/#mw-2026"
  },
  {
    title: "检查开多开少，更多取决于医生的习惯",
    text: "病情还不明确时，医生之间检查开多开少的差别，五到七成来自各自的偏好，和诊断水平有关的不到两成。",
    figure: "/images/research/pv-variation-sources.png",
    width: 1368,
    height: 612,
    figureAlt: "团队之间检查率差异按病人构成、诊断能力、检查偏好与风险信念的分解",
    paper: "医疗实践差异的效率含义",
    source: "工作论文，2026 年 10 月",
    anchor: "/research/#wp-variation"
  }
] as const;

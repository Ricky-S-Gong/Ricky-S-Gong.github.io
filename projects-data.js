window.projectCatalog = {
  categories: [
    {
      id: "sar-system",
      title: "SAR System",
      description:
        "Search, Advertising, and Recommendation systems, with practical case studies covering algorithms, evaluation, and real-world implementation.",
      order: 1,
    },
    {
      id: "nlp-large-language-model",
      title: "NLP & Large Language Model",
      description:
        "Language-focused projects spanning sentiment analysis, retrieval-augmented generation, tool use, and LLM-based reasoning systems.",
      order: 2,
    },
    {
      id: "causal-inference-experimentation",
      title: "Causal Inference & Experimentation",
      description:
        "Policy evaluation, behavioral studies, and product experiments where the main task is to identify effects clearly enough to support action.",
      order: 3,
    },
    {
      id: "machine-learning-deep-learning",
      title: "Machine Learning & Deep Learning",
      description:
        "Predictive modeling and representation-learning work built around customer signals, conversion behavior, and interpretable model analysis.",
      order: 4,
    },
    {
      id: "time-series-statistical-modelling",
      title: "Time Series & Statistical Modelling",
      description:
        "Forecasting and probabilistic modeling projects focused on market dynamics, demand patterns, and structured statistical inference over time.",
      order: 5,
    },
    {
      id: "data-systems-infrastructure",
      title: "Data Systems & Infrastructure",
      description:
        "Systems builds that make computation usable in practice, from operating-system abstractions to distributed storage and service architecture.",
      order: 6,
    },
  ],
  projects: [
    {
      slug: "sar-cosmos-lab",
      title: "SAR Cosmos Lab",
      subtitle: "Search, Advertising & Recommendation Portfolio",
      topic: "SAR Systems",
      primaryCategory: "SAR System",
      displayCategories: ["SAR System"],
      tags: ["Search", "Advertising", "Recommendation", "Evaluation", "Systems"],
      status: "In Progress",
      featured: true,
      yearLabel: "2026",
      coverLabel: "SAR System",
      miniDescription:
        "Explores how Search, Advertising, and Recommendation algorithms work, how they are implemented and evaluated, and where they fit in real systems.",
      externalHref: "https://ricky-s-gong.github.io/search-rec-ads-portfolio/en/",
    },
    {
      slug: "minimum-wage-unemployment",
      title: "Minimum Wage Shocks on Unemployment",
      subtitle: "Policy Evaluation",
      topic: "Labor Economics",
      primaryCategory: "Causal Inference & Experimentation",
      displayCategories: ["Causal Inference & Experimentation"],
      tags: ["DiD", "TWFE", "Labor", "Policy", "Panel Data"],
      status: "Completed",
      yearLabel: "2025",
      coverLabel: "Panel Regression",
      miniDescription:
        "Studies how minimum wage shocks affect unemployment using panel data methods, difference-in-differences, and two-way fixed effects.",
      resources: [
        {
          label: "Paper",
          href: "./project-resources/minimum-wage-unemployment/paper.pdf",
        },
      ],
      sourcePaths: ["/Users/ricky/Desktop/找工/文书/作品集/Minimum_Wage_Working_Paper.pdf"],
      sourceTypes: ["pdf"],
      detailType: "research-paper",
      detailSummary:
        "A county-month labor economics paper evaluating California's January 2021 minimum wage increase as a quasi-experiment. The project combines difference-in-differences, two-way fixed effects, and dynamic lag control to separate the policy signal from persistent unemployment dynamics during the post-COVID recovery.",
      detailSections: {
        problemDefinition:
          "<p>I worked on this paper under the guidance of <a href=\"https://sites.google.com/a/illinois.edu/eunyichung/\" target=\"_blank\" rel=\"noreferrer\">Prof. EunYi Chung</a>. The paper asks a narrow causal question: did California's January 2021 minimum wage increase raise county-level unemployment relative to a comparable control state? The design focuses on whether the policy produced a measurable labor-market shock during the recovery period after the initial COVID downturn, and whether that effect differed across counties with different baseline unemployment conditions.</p>",
        whyItMatters:
          "<p>Minimum wage policy sits at the center of an efficiency-versus-equity debate. For policy design, the real issue is not just whether wages rise, but whether labor markets absorb the shock symmetrically across places. A credible answer requires more than a raw before-after comparison, because the period also contains nationwide pandemic shocks, local labor-market persistence, and large baseline differences between counties.</p>",
        dataAndSetup:
          "<p>The empirical setup uses monthly county-level unemployment data from the Bureau of Labor Statistics for California and New York from January 2018 through January 2025. The final panel contains 10,200 county-month observations, with log unemployment as the main outcome. California is the treated state, New York supplies the control counties, and the post period begins in January 2021. The paper deliberately uses high-frequency administrative data rather than survey measures because the identification strategy depends on a stable panel with broad geographic coverage.</p>",
        methodDesign:
          "<p>The identification strategy follows the Rubin causal model and targets the average treatment effect on treated California counties. The key assumption is parallel trends: absent the policy, unemployment in California and New York counties would have evolved similarly. To probe that assumption, the paper combines pre-treatment trend plots with polynomial state-specific time-trend tests and placebo-style reasoning. It then adds a heterogeneity design based on high-versus-low baseline unemployment counties to test whether the effect varies with local labor-market conditions.</p>",
        modelPath:
          "<p>The analysis is estimated in three layers: a baseline DID, a two-way fixed-effects model with county and month effects, and a richer TWFE specification with a lagged dependent variable. That last step matters because unemployment is highly persistent, and the ACF/PACF diagnostics point to an AR(1)-like structure. Rather than letting persistence mechanically inflate the treatment coefficient, the final specification asks what policy effect remains once serial dependence is controlled for.</p>",
        mathematicalCore:
          "<p>The estimand is the average treatment effect on treated counties:</p><div class=\"math-block\">\\[ \\mathrm{ATT} = \\mathbb{E}\\left[Y_{it}(1) - Y_{it}(0) \\mid D_i^{\\text{treatment}} = 1,\\; t \\geq \\text{Jan 2021}\\right]. \\]</div><p>Here, \\(Y_{it}(1)\\) and \\(Y_{it}(0)\\) are the treated and untreated potential outcomes for county \\(i\\) in month \\(t\\), and the conditioning event picks out treated California counties in the post-policy period. The core regression is a DID with fixed effects and dynamic persistence control:</p><div class=\"math-block\">\\[ \\log(Y_{it}) = \\beta_0 + \\beta_1 D_i^{\\text{treatment}} + \\beta_2 D_t^{\\text{post}} + \\beta_3 \\left(D_i^{\\text{treatment}} D_t^{\\text{post}}\\right) + \\rho \\log(Y_{i,t-1}) + \\gamma_i + \\delta_t + u_{it}. \\]</div><p>In this regression, \\(Y_{it}\\) is unemployment in county \\(i\\) during month \\(t\\); \\(D_i^{\\text{treatment}}\\) marks treated California counties; \\(D_t^{\\text{post}}\\) marks post-January-2021 months; \\(\\beta_3\\) is the policy effect of interest; \\(\\rho\\) captures persistence through lagged unemployment; \\(\\gamma_i\\) and \\(\\delta_t\\) are county and month fixed effects; and \\(u_{it}\\) is the residual shock.</p>",
        evaluation:
          "<p>The naive DID and TWFE specifications both estimate a treatment coefficient of 0.213, which corresponds to a 23.7% relative increase in unemployment. Once lagged unemployment is added, the coefficient falls to 0.023 and remains statistically significant, implying a more modest 2.3% relative increase after accounting for persistence. The heterogeneity analysis finds no meaningful difference between high- and low-unemployment counties, and the pre-trend regressions show no statistically significant differential time trends across states before treatment. In other words, the paper's main signal is smaller than the naive estimate but still survives the key robustness checks.</p>",
        decisionTakeaway:
          "<p>The practical takeaway is not that minimum wage policy has a mechanically large employment cost, but that even a moderate policy shock can be detectable once the comparison group and time structure are chosen carefully. For decision-oriented analytics, this project shows how to move from a politically charged question to a disciplined empirical design: define the counterfactual, check the identifying assumptions, then report an effect size that reflects persistence rather than over-attributing trend continuation to the policy itself.</p>",
        limitations:
          "<p>The design still has the usual panel-DID limits. The control state may differ from California in ways not fully captured by fixed effects, the post-COVID recovery period is unusually volatile, and the paper does not include richer monthly county covariates such as industrial structure or demographics because those measures are not consistently available at the same frequency. The lagged-outcome specification also trades some interpretability for a more realistic treatment of serial correlation.</p>",
        nextSteps:
          "<p>The natural extensions are an event-study specification, alternative control-state constructions, and richer labor-market outcomes beyond headline unemployment. A further step would be to test whether sector composition or local wage exposure mediates the effect, which would move the paper from average treatment effects to a more policy-targeted understanding of where wage floors bind most strongly.</p>",
      },
      detailSectionTitles: {
        problemDefinition: "Policy question",
        whyItMatters: "Why this needs causal design",
        dataAndSetup: "Panel and comparison setup",
        methodDesign: "Identification logic",
        modelPath: "Specification choices",
        mathematicalCore: "Estimand and regression",
        evaluation: "What survives the checks",
        decisionTakeaway: "What the result means in practice",
        limitations: "Where the design can still break",
        nextSteps: "What I would test next",
      },
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: true,
        methodDesign: true,
        modelPath: true,
        systemPipeline: false,
        mathematicalCore: true,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "nutrition-label-diet-choices",
      title: "Nutrition Label Education and Healthy Diet Choices",
      subtitle: "Behavioral Choice Analysis",
      topic: "Consumer Decision-Making",
      primaryCategory: "Causal Inference & Experimentation",
      displayCategories: ["Causal Inference & Experimentation"],
      tags: ["Experiment Design", "DiD", "Survey", "Health", "Consumer Behavior"],
      status: "Completed",
      yearLabel: "2022",
      coverLabel: "RCT Design",
      miniDescription:
        "Examines whether nutrition label education shifts consumer diet choices through a survey-based experiment and causal treatment-effect estimation.",
      resources: [
        {
          label: "Paper",
          href: "./project-resources/nutrition-label-diet-choices/paper.pdf",
        },
      ],
      sourcePaths: [
        "/Users/ricky/Desktop/找工/文书/作品集/Nutrition Label Education on Healthy Diet Choices (Reduced File Size).pdf",
      ],
      sourceTypes: ["pdf"],
      detailType: "research-paper",
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: true,
        methodDesign: true,
        modelPath: true,
        systemPipeline: false,
        mathematicalCore: true,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "email-funding-conversion-experiment",
      title: "Email Delivery Experiment on Funding Conversion",
      subtitle: "Fintech Product Experimentation",
      topic: "Experimentation",
      primaryCategory: "Causal Inference & Experimentation",
      displayCategories: ["Causal Inference & Experimentation"],
      tags: ["A/B Testing", "Experimentation", "Fintech", "Funnel Analysis", "Product Analytics"],
      status: "Completed",
      yearLabel: "2026",
      coverLabel: "Fintech Experiment",
      miniDescription:
        "Designs and analyzes a multi-arm email experiment to understand funding conversion behavior using experimentation, funnel analytics, and product metrics.",
      resources: [
        {
          label: "GitHub",
          href: "https://github.com/Ricky-S-Gong/email-ab-experiment-fintech",
        },
        {
          label: "Report",
          href: "./project-resources/email-funding-conversion-experiment/report.pdf",
        },
      ],
      sourcePaths: ["/Users/ricky/Desktop/找工/Data班课/Project-3"],
      sourceTypes: ["readme", "notebook", "report", "assets"],
      detailType: "applied-ml",
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: true,
        methodDesign: true,
        modelPath: false,
        systemPipeline: false,
        mathematicalCore: false,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "bgm-focused-task-performance",
      title: "The Effect of Background Music on Focused Tasks",
      subtitle: "Behavior and Focus Study",
      topic: "Behavioral Experiment",
      primaryCategory: "Causal Inference & Experimentation",
      displayCategories: ["Causal Inference & Experimentation", "Time Series & Statistical Modelling"],
      tags: ["Experimental Design", "Mixed Effects", "ANOVA", "Behavior", "Statistics"],
      status: "Completed",
      yearLabel: "2024",
      coverLabel: "Nested Blocked Experiment",
      miniDescription:
        "Tests how background music conditions affect focused-task performance using controlled experimental design and statistical modelling.",
      resources: [
        {
          label: "Paper",
          href: "./project-resources/bgm-focused-task-performance/paper.pdf",
        },
      ],
      sourcePaths: ["/Users/ricky/Desktop/找工/文书/作品集/BGM_Working_Paper.pdf"],
      sourceTypes: ["pdf"],
      detailType: "research-paper",
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: true,
        methodDesign: true,
        modelPath: true,
        systemPipeline: false,
        mathematicalCore: true,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "natural-gas-consumption-forecasting",
      title: "U.S. Natural Gas Consumption Forecasting",
      subtitle: "Energy Demand Forecasting",
      topic: "Forecasting",
      primaryCategory: "Time Series & Statistical Modelling",
      displayCategories: ["Time Series & Statistical Modelling"],
      tags: ["Time Series", "Forecasting", "R", "Energy", "Statistical Modelling"],
      status: "Completed",
      yearLabel: "2024",
      coverLabel: "Energy Forecast",
      miniDescription:
        "Forecasts U.S. natural gas consumption using time series analysis and structured statistical modelling on energy and macroeconomic data.",
      resources: [
        {
          label: "Report",
          href: "./project-resources/natural-gas-consumption-forecasting/report.pdf",
        },
      ],
      sourcePaths: ["/Users/ricky/Desktop/UIUC/STAT429/Project"],
      sourceTypes: ["rmd", "pdf", "html", "xlsx"],
      detailType: "research-paper",
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: true,
        methodDesign: true,
        modelPath: true,
        systemPipeline: false,
        mathematicalCore: true,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "bayesian-statistical-modeling",
      title: "Metropolis-Hastings for Bayesian Posterior Sampling",
      subtitle: "Bayesian Inference and MCMC",
      topic: "Metropolis-Hastings Algorithm",
      primaryCategory: "Time Series & Statistical Modelling",
      displayCategories: ["Time Series & Statistical Modelling"],
      tags: ["Bayesian", "MCMC", "Posterior Inference", "R", "Statistical Modelling"],
      status: "Completed",
      yearLabel: "2024",
      coverLabel: "M-H Sampling",
      miniDescription:
        "Studies Bayesian posterior sampling through the Metropolis-Hastings algorithm, proposal design, and convergence diagnostics for probabilistic inference.",
      resources: [
        {
          label: "Report",
          href: "./project-resources/bayesian-statistical-modeling/report.pdf",
        },
      ],
      sourcePaths: ["/Users/ricky/Desktop/UIUC/STAT431/Project"],
      sourceTypes: ["rmd", "pdf", "html"],
      detailType: "research-paper",
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: true,
        methodDesign: true,
        modelPath: true,
        systemPipeline: false,
        mathematicalCore: true,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "champaign-rental-price-forecasting",
      title: "Forecasting Rental Prices in Champaign",
      subtitle: "Housing Market Forecasting",
      topic: "Housing Analytics",
      primaryCategory: "Time Series & Statistical Modelling",
      displayCategories: ["Time Series & Statistical Modelling", "Machine Learning & Deep Learning"],
      tags: ["Time Series", "Forecasting", "Housing", "DuckDB", "LSTM"],
      status: "Completed",
      yearLabel: "2024",
      coverLabel: "Time Series ML",
      miniDescription:
        "Forecasts rental prices in Champaign using time series methods and machine learning models on housing, demographic, and macroeconomic signals.",
      resources: [
        {
          label: "Paper",
          href: "./project-resources/champaign-rental-price-forecasting/paper.pdf",
        },
      ],
      sourcePaths: ["/Users/ricky/Desktop/找工/文书/作品集/URES_Paper.pdf"],
      sourceTypes: ["pdf"],
      detailType: "research-paper",
      detailSummary:
        "A housing forecasting project built around Champaign's student-driven rental market. The paper compares classical time-series baselines, robust regression, tree-based methods, and lightweight deep learning, then shows why Prophet's trend-plus-seasonality structure is the best fit for this setting.",
      detailSections: {
        problemDefinition:
          "<p>This project asks how to forecast rental prices in Champaign, Illinois with enough accuracy to support financial planning and local housing decisions. The modeling problem is interesting because the market is shaped by a strong academic cycle, persistent upward trends, and shocks such as COVID-era disruptions, which means a simple static regression misses the dynamics that matter most.</p>",
        whyItMatters:
          "<p>In a student-heavy city, rent is one of the most immediate budget constraints for households. Better forecasts help individual renters plan ahead, but they also help policymakers understand whether local price growth is cyclical, structural, or shock-driven. The project therefore sits at the intersection of practical forecasting and market interpretation: it is not just about minimizing forecast error, but about choosing a model family that respects the city's demand pattern.</p>",
        dataAndSetup:
          "<p>The response variable is Zillow's Observed Rent Index (ZORI) for Champaign. The feature set combines economic indicators, demographic and social indicators, and real-estate market variables, including CPI, hourly earnings, real interest rates, UIUC student counts, local population, poverty rate, vacancy rates, new housing supply, days on market, and a COVID shock proxy. Because the source data arrive at mixed frequencies, the pipeline converts all inputs to monthly frequency, forward-fills yearly and semesterly measures when appropriate, averages daily measures into months, and uses <code>IterativeImputer</code> to handle missing values while preserving relationships across variables. The final modeling window runs from July 2016 to July 2024.</p>",
        methodDesign:
          "<p>The project is designed as a model-comparison study rather than a single-model proof. It starts with interpretable baselines, then tests whether more flexible machine-learning models actually help once the problem is expressed as a time-dependent forecasting task. Evaluation is done in both an <em>n</em>-step-ahead setting and a rolling expanding-window setting, so the analysis can distinguish static holdout performance from the more realistic scenario where the model is updated as new observations arrive.</p>",
        modelPath:
          "<p>The modeling path includes linear regression with time trend, monthly dummies, lagged response terms, and 21 covariates; first-differenced KNN and decision trees; tree ensembles such as Random Forest, XGBoost, and LightGBM; Huber regression for outlier robustness; Prophet for trend-plus-seasonality forecasting; and lightweight deep-learning baselines such as MLP and LSTM. A clear lesson from the comparison is that models built around split-based extrapolation struggle with the market's upward trajectory, while methods that explicitly encode temporal structure or robustness to outliers behave much better.</p>",
        systemPipeline:
          "<p>The end-to-end workflow is: collect heterogeneous data sources, harmonize everything to monthly frequency, impute missing entries, run exploratory diagnostics such as seasonal decomposition and ACF/PACF, fit baseline and advanced models under a common evaluation framework, then use the strongest model for short-horizon forward forecasts. In practice, this pipeline matters as much as the final model choice, because the forecast quality depends on disciplined preprocessing and evaluation rather than on one isolated algorithmic trick.</p>",
        mathematicalCore:
          "<p>The baseline regression uses time trend, seasonality, lag structure, and exogenous covariates:</p><div class=\"math-block\">\\[ Y_t = \\beta_0 + \\beta_1 t + \\sum_{m=1}^{11} \\gamma_m D_m + \\delta_1 Y_{t-1} + \\sum_{k=1}^{21} \\theta_k X_{k,t} + \\varepsilon_t. \\]</div><p>Here, \\(Y_t\\) is the rent index at month \\(t\\), \\(D_m\\) is the dummy for calendar month \\(m\\), \\(X_{k,t}\\) is the \\(k\\)-th exogenous feature at time \\(t\\), and \\(\\varepsilon_t\\) is the residual. The final winning model is Prophet, which decomposes the series additively:</p><div class=\"math-block\">\\[ y(t) = g(t) + s(t) + h(t) + \\varepsilon_t, \\]</div><p>In that decomposition, \\(y(t)\\) is the observed rent index, \\(g(t)\\) captures piecewise-linear trend, \\(s(t)\\) captures seasonality through a Fourier expansion, \\(h(t)\\) accounts for irregular recurring effects, and \\(\\varepsilon_t\\) is the remaining noise. In this project, Prophet's changepoint prior scale was tuned to 0.001 and the seasonality prior scale to 1.0 to balance flexibility against overfitting.</p>",
        evaluation:
          "<p>The baselines already show the core pattern. Linear regression is strong and stable, with rolling MSE 198.51, but it is still outperformed by models built to absorb anomalies more gracefully. Huber regression improves robustness, yet Prophet produces the best overall results: test MSE 183.65, test MAE 10.68, rolling MSE 175.11, and rolling MAE 11.09. Tree-based methods and KNN perform materially worse because they cannot extrapolate a pronounced upward trend. The final Prophet forecast places the Champaign rental index for early 2025 roughly between 1324.90 and 1330.11.</p>",
        decisionTakeaway:
          "<p>The business-facing lesson is that forecasting quality comes from matching model structure to market structure. In this setting, the best-performing model is not the most complex one, but the one that explicitly represents trend shifts and recurring seasonality while staying robust to shocks. For rental-market planning, that makes the forecasts more usable for budgeting, policy conversations, and scenario framing than a black-box model that fails to extrapolate the city's trajectory.</p>",
        limitations:
          "<p>The study is still constrained by a relatively small local time series and by the need to harmonize mixed-frequency data. Some important local signals may also be imperfectly measured or lagged. More expressive deep-learning models were tested only lightly, and the project does not yet combine external event information or richer spatial signals that may matter for submarket-level forecasts.</p>",
        nextSteps:
          "<p>The clearest next steps are to extend the horizon with fresh post-2024 data, test hybrid models that combine Prophet-style structure with machine-learning residual correction, and incorporate richer external regressors such as permitting activity, university policy changes, or neighborhood-level supply shifts. Those extensions would make the framework more useful not just for one city, but for other university-driven rental markets with similar seasonal dynamics.</p>",
      },
      detailSectionTitles: {
        problemDefinition: "Forecasting question",
        whyItMatters: "Why this market is tricky",
        dataAndSetup: "Data and feature table",
        methodDesign: "How I compared models",
        modelPath: "Model families",
        systemPipeline: "Forecasting workflow",
        mathematicalCore: "Forecasting equations",
        evaluation: "What actually won",
        decisionTakeaway: "Why the output is useful",
        limitations: "Current weak spots",
        nextSteps: "How I would improve it",
      },
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: true,
        methodDesign: true,
        modelPath: true,
        systemPipeline: true,
        mathematicalCore: true,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "conversion-rate-modeling-optimization",
      title: "Conversion Rate Modeling and Optimization",
      subtitle: "Conversion Optimization",
      topic: "Business Conversion Analytics",
      primaryCategory: "Machine Learning & Deep Learning",
      displayCategories: ["Machine Learning & Deep Learning"],
      tags: ["Classification", "XGBoost", "LightGBM", "Threshold Tuning", "Business Analytics"],
      status: "Completed",
      yearLabel: "2026",
      coverLabel: "Conversion Funnel",
      miniDescription:
        "Models conversion probability and business optimization tradeoffs using supervised learning, threshold tuning, and conversion analytics.",
      resources: [],
      sourcePaths: ["/Users/ricky/Desktop/找工/Data班课/Project-2"],
      sourceTypes: ["notebook", "pkl", "csv", "docx"],
      detailType: "applied-ml",
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: true,
        methodDesign: false,
        modelPath: true,
        systemPipeline: true,
        mathematicalCore: false,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "trm-mechanistic-interpretability",
      title: "Mechanistic Interpretability for TRM",
      subtitle: "Mechanistic Interpretability",
      topic: "Model Interpretability",
      primaryCategory: "Machine Learning & Deep Learning",
      displayCategories: ["Machine Learning & Deep Learning", "NLP & Large Language Model"],
      tags: ["Interpretability", "SAE", "Ablation", "PyTorch", "Deep Learning"],
      status: "Completed",
      yearLabel: "2026",
      coverLabel: "Circuits & Ablation Study",
      miniDescription:
        "Studies mechanistic interpretability through sparse autoencoders, ablation workflows, and model-behavior analysis in deep learning systems.",
      resources: [
        {
          label: "Report",
          href: "./project-resources/trm-mechanistic-interpretability/report.pdf",
        },
      ],
      sourcePaths: ["/Users/ricky/Desktop/Penn/ESE5460/Project"],
      sourceTypes: ["pdf", "ipynb", "readme", "py"],
      detailType: "applied-ml",
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: true,
        methodDesign: true,
        modelPath: true,
        systemPipeline: true,
        mathematicalCore: true,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "llm-powered-churn-analysis-system",
      title: "LLM-Powered Churn Analysis System",
      subtitle: "Retention Intelligence System",
      topic: "Customer Retention Intelligence",
      primaryCategory: "NLP & Large Language Model",
      displayCategories: ["NLP & Large Language Model"],
      tags: ["LLM", "RAG", "Fine-Tuning", "Churn", "Predictive Modelling"],
      status: "Completed",
      yearLabel: "2025",
      coverLabel: "RAG System",
      miniDescription:
        "Builds an LLM-powered churn analysis system using hybrid retrieval RAG (vector + BM25), fine-tuning, and structured JSON outputs for decision support.",
      resources: [
        {
          label: "GitHub",
          href: "https://github.com/Ricky-S-Gong/LLM-Churn-Analysis-System",
        },
        {
          label: "Paper",
          href: "./project-resources/llm-powered-churn-analysis-system/paper.pdf",
        },
      ],
      sourcePaths: ["/Users/ricky/Desktop/LLM-Project"],
      sourceTypes: ["readme", "paper", "ipynb", "py", "data"],
      detailType: "llm-system",
      detailSummary:
        "An end-to-end churn-analysis system that replaces opaque binary prediction with citation-backed natural-language analysis. The project combines hybrid retrieval, QLoRA fine-tuning, and deterministic post-processing so a business stakeholder can ask a question such as why a customer segment is churning and receive a structured, auditable answer.",
      detailSections: {
        problemDefinition:
          "<p>Traditional churn models usually stop at a binary prediction. This project takes a different angle: given a natural-language question such as <em>Why are fiber optic customers churning?</em>, can a system retrieve the right customer records, explain the main failure modes, and return actionable recommendations in a structured format that a product or retention team can audit? The target is not just prediction, but analysis that a business stakeholder can actually use.</p>",
        whyItMatters:
          "<p>Retention work is expensive when the analytical output is hard to trust. Business teams need more than a churn score; they need interpretable reasons, concrete actions, and traceability back to real customer evidence. This project is a simplified open-source reproduction of an industry workflow, using public telecom data instead of restricted company data so the system can be demonstrated end-to-end without API cost or compliance issues.</p>",
        dataAndSetup:
          "<p>The system uses the Kaggle Telco Customer Churn with Realistic Feedback dataset, which contains 7,043 customer records, 21 structured features, a churn rate of 26.5%, and a free-text customer feedback field for every record. Each customer is converted into a unified document that merges demographics, account information, subscribed services, billing variables, churn label, and raw feedback text. That representation lets the retrieval layer search both structured and unstructured signals at once.</p>",
        methodDesign:
          "<p>The workflow is intentionally staged. First, a RAG pipeline retrieves a small set of relevant customer records for each query. Second, a teacher-student distillation process uses a larger Qwen2.5-14B teacher to generate domain-specific JSON training data across 122 churn-analysis queries and three retrieval depths. Third, a 7B student model is fine-tuned with QLoRA. Finally, post-processing is added after evaluation revealed that fine-tuning improved structure and detail but introduced citation regression. The result is a hybrid system rather than a pure generative model.</p>",
        modelPath:
          "<p>The retrieval layer combines dense and sparse search: <code>BAAI/bge-base-en-v1.5</code> embeddings are indexed with FAISS <code>IndexFlatIP</code>, BM25 handles exact keyword matching, and Reciprocal Rank Fusion merges the two rankings. Generation is handled by 4-bit quantized <code>Qwen2.5-7B-Instruct</code>. Fine-tuning uses QLoRA with LoRA rank 16, alpha 32, dropout 0.05, and coverage over both attention and MLP projection layers, training about 40.4 million parameters while keeping the frozen base model in NF4 quantization. The adapter itself is only about 77 MB, which makes the workflow feasible on a free or low-cost Colab setup.</p>",
        systemPipeline:
          "<p>The deployed logic follows three stages. <strong>Stage 1:</strong> ingest CSV data, build customer documents, compute embeddings, and run hybrid retrieval. <strong>Stage 2:</strong> generate supervised examples with a 14B teacher and fine-tune the 7B student with QLoRA. <strong>Stage 3:</strong> run an improved inference pipeline that validates citations against retrieved customer IDs and overrides subjective LLM risk labels with a deterministic risk score. That last stage is important because it turns the system from a polished demo into something closer to a production-grade analytics copilot.</p>",
        mathematicalCore:
          "<p>The retrieval score uses Reciprocal Rank Fusion across dense and sparse search:</p><div class=\"math-block\">\\[ \\mathrm{RRF}(d) = \\sum_{r \\in \\{\\text{vector},\\,\\text{BM25}\\}} \\frac{w_r}{k + \\mathrm{rank}_r(d)}. \\]</div><p>In the retrieval formula, \\(d\\) is a candidate customer document, \\(r\\) indexes the retrieval channel, \\(w_r\\) is the weight assigned to that channel, \\(k\\) is the smoothing constant, and \\(\\mathrm{rank}_r(d)\\) is the rank of document \\(d\\) under retriever \\(r\\). The fine-tuning objective is standard supervised causal language modeling:</p><div class=\"math-block\">\\[ \\mathcal{L}(\\theta; x, y) = -\\frac{1}{T} \\sum_{t=1}^{T} \\log P_\\theta(y_t \\mid y_{&lt;t}, x). \\]</div><p>In the loss, \\(\\theta\\) denotes trainable model parameters, \\(x\\) is the retrieved prompt context, \\(y\\) is the target structured response, \\(T\\) is the output length, and \\(P_\\theta(y_t \\mid y_{&lt;t}, x)\\) is the token probability at step \\(t\\). At inference time, the final risk score is computed deterministically from churn rate, tenure, charges, and contract type:</p><div class=\"math-block\">\\[ R_{\\mathrm{total}} = 0.35R_{\\mathrm{churn}} + 0.25R_{\\mathrm{tenure}} + 0.20R_{\\mathrm{charge}} + 0.20R_{\\mathrm{contract}}. \\]</div><p>Here, \\(R_{\\mathrm{churn}}\\), \\(R_{\\mathrm{tenure}}\\), \\(R_{\\mathrm{charge}}\\), and \\(R_{\\mathrm{contract}}\\) are normalized component risks, and the weights are fixed to sum to one. This combination is what makes the system both expressive and auditable: the LLM writes the narrative, but critical trust-sensitive pieces are still grounded in explicit algorithms.</p>",
        evaluation:
          "<p>The initial Phase 8 comparison showed a mixed outcome. Both the base and fine-tuned models achieved 100% JSON validity, field completeness, and type correctness, but fine-tuning hurt citation accuracy, dropping it from 85% to 70%, while risk alignment stayed at 60%. Rather than retraining again, the project added post-processing. In the final three-way comparison, the improved pipeline reached 100% JSON compliance, 100% citation accuracy, and a 92% overall score, outperforming both the original base and fine-tuned systems. The key lesson is that post-training fixes can be more valuable than blindly pushing another tuning round.</p>",
        decisionTakeaway:
          "<p>This project is a strong example of how to connect modern NLP tooling to business decision support. The system turns a vague retention question into a compact analysis package with summary, top reasons, risk level, recommended actions, and evidence-linked citations. That is closer to how real business teams consume analytics than a standalone model score, and it shows how LLM systems can be made more decision-ready when retrieval, evaluation, and deterministic safeguards are designed together.</p>",
        limitations:
          "<p>The project still inherits the limitations of a public reproduction. The dataset is telecom-specific, the evaluation set is small, and the post-processing rules encode a particular view of what risk should mean. Fine-tuning also improved some behaviors while regressing others, which is a reminder that small domain datasets can teach format and style faster than they teach true reasoning robustness.</p>",
        nextSteps:
          "<p>The most promising extensions are broader offline evaluation, stronger retrieval diagnostics, better calibration of the deterministic risk formula, and a richer agent layer that can call tools for cohorting, trend decomposition, or customer-level drill-down. Another high-value direction would be to compare this RAG-plus-post-processing design against a pure classifier-plus-template baseline to quantify exactly where the LLM adds business value.</p>",
      },
      detailSectionTitles: {
        problemDefinition: "Business question",
        whyItMatters: "Why a score alone is not enough",
        dataAndSetup: "Open-data reproduction setup",
        methodDesign: "System design choices",
        modelPath: "Retrieval and fine-tuning stack",
        systemPipeline: "End-to-end pipeline",
        mathematicalCore: "Ranking, training, and risk scoring",
        evaluation: "What improved and what broke",
        decisionTakeaway: "Why the final system is more usable",
        limitations: "Current limits",
        nextSteps: "What I would build next",
      },
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: true,
        methodDesign: true,
        modelPath: true,
        systemPipeline: true,
        mathematicalCore: true,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "before-the-answer",
      title: "Before the Answer: What Prompt Activations Reveal About Math Reasoning Failures",
      subtitle: "CIS 5300 Natural Language Processing · University of Pennsylvania · Fall 2026",
      topic: "LLM Interpretability and Routing",
      primaryCategory: "NLP & Large Language Model",
      displayCategories: ["NLP & Large Language Model"],
      tags: ["LLM", "Interpretability", "SAE", "Model Routing", "Ablation"],
      status: "Completed",
      yearLabel: "2026",
      coverLabel: "Prompt Activation Probing",
      miniDescription:
        "Uses Gemma 3 prompt activations to predict math reasoning failures, route difficult questions to a larger model, and investigate behavior-specific sparse features.",
      resources: [
        { label: "GitHub", href: "https://github.com/Ricky-S-Gong/cis5300-term-project" },
        { label: "Final Report", href: "https://drive.google.com/file/d/1POuHyX0O67JKpOokRXyNmj8jdwJ4W3y5/view" },
        { label: "Slides", href: "https://drive.google.com/file/d/1jCg4f8OVemn82ZD3t04rOnkbA8JBPV7-/view" },
        { label: "Talk", href: "https://drive.google.com/file/d/14AqUvIGXAQ9Np_EB-n-7bZ4m_JyQX1ds/view" },
      ],
      detailSummary:
        "Course research by Ricky Gong, Eric Gu, Allan Meng, and Jerry Li.",
      detailSummaryZh: "课程研究项目，作者为 Ricky Gong、Eric Gu、Allan Meng 和 Jerry Li。",
      detailType: "course-research",
      detailSections: {
        whyItMatters:
          `<div class="research-lead">
            <div class="research-lead-copy">
              <p>Can Gemma 3 tell it is likely to miss a math problem before it writes the first answer token? We use the 1B model’s prompt activations to predict failure and decide when to hand the question to the 4B model.</p>
              <dl class="research-metrics">
                <div><dt>GSM8K answer accuracy</dt><dd>75.77%</dd></div>
                <div><dt>Questions routed to 4B</dt><dd>31.68%</dd></div>
              </dl>
              <p class="research-note">Raw Last MLP at the 25% development target. The 1B-only baseline answered 61.18% correctly.</p>
            </div>
            <figure class="detail-figure project-routing-teaser">
              <a href="./project-resources/before-the-answer/routing-teaser.png?v=20261224-project-gallery-0085" target="_blank" rel="noreferrer">
                <img src="./project-resources/before-the-answer/routing-teaser.png?v=20261224-project-gallery-0085" width="920" height="890" alt="A Gemma 3 failure probe reads raw or sparse prompt features and routes a serving-size problem to the 4B model, which answers 48 grams instead of 0.8 grams.">
              </a>
              <figcaption>Figure 1 from the course report. On this GSM8K example, the raw probe escalates a unit-conversion problem to 4B.</figcaption>
            </figure>
          </div>`,
        dataAndSetup:
          `<p>GSM8K is divided into 6,726 training, 747 development, and 1,319 official test questions, with normalized duplicates checked across splits. The 1B model fails on 38.82% of test questions under greedy decoding with a 2,048-token limit. The 1,000-question SVAMP dataset provides a transfer evaluation. Probe results and offline routing results are averaged across five seeds.</p>`,
        methodDesign:
          `<h3>Prompt-only failure probes</h3>
          <p>Extract the 1,152-dimensional residual state after block 13 of Gemma 3 1B IT and compare it with features from a 16,384-latent Gemma Scope 2 JumpReLU sparse autoencoder (SAE). Evaluate logistic, MLP and LSTM heads using the final token, the mean of up to 32 prompt tokens, or the ordered final 32 tokens. Compare frozen SAE features with features jointly tuned using normalized reconstruction error and class-balanced binary cross-entropy, while keeping Gemma frozen.</p>
          <h3>Selective model routing</h3>
          <p>Set failure-score cutoffs on the development set for target escalation rates of 10%, 25%, and 50%. During prefill, continue with 1B and reuse its KV cache when the score is below the cutoff, or pass the question to 4B otherwise. Offline evaluation replays saved greedy completions and compares against random routing at matched 4B call counts.</p>
          <h3>Behavior-specific joint ablation</h3>
          <p>Identify wrong-referent errors (using the wrong comparison quantity) and omitted-multiplier errors (missing a required per-unit factor). Rank tuned SAE latents by their activation-frequency gap between eligible training solutions with and without each behavior. Lock the top 10, 20, and 30 features, then zero each group at the final prompt token and compare generated solutions with full SAE reconstruction. A condition-blind automated judge scores target errors and a numeric parser checks answer accuracy.</p>`,
        evaluation:
          `<h3>Failure prediction</h3>
          <p>Raw activations achieve the highest test AUROC in all matched head and token-window comparisons. Task tuning improves SAE AUROC in four of five settings by point estimate. The raw final-token MLP reaches 0.7788 AUROC, while the tuned SAE final-token logistic probe leads thresholded classification accuracy at 71.98% (AUROC 0.7712). The majority baseline achieves 61.18% classification accuracy.</p>
          <h3>GSM8K routing</h3>
          <p>At the primary 25% development target, actual test call rates range from 29.40% to 31.68%. All three routers improve on random routing at matched call counts.</p>
          <figure class="research-chart">
            <figcaption>GSM8K test answer accuracy</figcaption>
            <ul>
              <li><span>1B only</span><span class="research-bar" style="--value: 61.18%" aria-hidden="true"></span><strong>61.18%</strong></li>
              <li><span>Raw Mean32 MLP</span><span class="research-bar" style="--value: 75.18%" aria-hidden="true"></span><strong>75.18%</strong></li>
              <li class="research-chart-best"><span>Raw Last MLP</span><span class="research-bar" style="--value: 75.77%" aria-hidden="true"></span><strong>75.77%</strong></li>
              <li><span>Tuned SAE Last</span><span class="research-bar" style="--value: 75.39%" aria-hidden="true"></span><strong>75.39%</strong></li>
            </ul>
            <div class="research-chart-scale" aria-hidden="true"><span>0%</span><span>50%</span><span>100%</span></div>
          </figure>
          <details class="research-result-details">
            <summary>4B call rates and gains over matched random routing</summary>
            <div class="research-result-table" tabindex="0" role="region" aria-label="GSM8K routing results">
              <table>
                <thead>
                  <tr><th>Policy</th><th>4B calls</th><th>Answer accuracy</th><th>Gain vs. random (pp)</th></tr>
                </thead>
                <tbody>
                  <tr><td>1B only</td><td>0.00%</td><td>61.18%</td><td>—</td></tr>
                  <tr><td>Raw Mean32 MLP</td><td>30.40%</td><td>75.18%</td><td>+5.19</td></tr>
                  <tr><td>Raw Last MLP</td><td>31.68%</td><td>75.77%</td><td>+5.41</td></tr>
                  <tr><td>Tuned SAE Last logistic</td><td>29.40%</td><td>75.39%</td><td>+5.78</td></tr>
                </tbody>
              </table>
            </div>
          </details>
          <p>The Raw Last MLP gains 14.59 percentage points over 1B alone, with a 95% paired bootstrap confidence interval of [12.60, 16.62] percentage points. On a 48-question online A100 timing experiment, its mean latency falls from 15.96 s to 10.19 s, and p95 from 54.70 s to 25.49 s, while median latency rises slightly.</p>
          <h3>Transfer to SVAMP</h3>
          <p>With the same frozen probes and thresholds, escalation falls to 1.74–4.66% and answer accuracy rises from 70.70% to 71.34–71.94%. Gains over matched random routing at the primary target are inconclusive.</p>
          <h3>Joint ablation</h3>
          <p>Zeroing the top 20 features yields the largest observed reductions in the target errors, 0.49 percentage points for wrong referents and 0.87 for omitted multipliers. Top-30 ablations yield the largest overall answer-accuracy gains for each behavior, 1.36 and 0.91 percentage points respectively. Individual solutions show repaired reference choices and restored multipliers, but aggregate effects on the targeted errors remain inconclusive.</p>`,
        decisionTakeaway:
          `<p>Prompt activations provide a practical signal for allocating inference across a small and a large model. Raw states are strong predictors, while task-tuned sparse features offer a complementary representation for thresholded prediction and behavior-focused experiments. The results support further investigation of sparse feature interventions and adaptive routing budgets.</p>`,
        limitations:
          `<p>The findings are limited to one Gemma model pair and English math word problems. Earlier test rankings informed two routing candidates. Fixed development thresholds can exceed the target call budget and transfer unevenly across datasets. The timing experiment covers only 48 batch-one requests on a single A100. Ablation uses one tuned SAE, one layer, one token position, and automated behavior judgments, with few paired changes in error status. Further validation across models, datasets, and independently selected intervention groups would strengthen the evidence.</p>
          <p>See the <a href='https://drive.google.com/file/d/1POuHyX0O67JKpOokRXyNmj8jdwJ4W3y5/view' target='_blank' rel='noreferrer'>Final CIS 5300 course report</a> for Tables 2–7 and Appendices C–E.</p>`,
      },
      detailSectionsZh: {
        whyItMatters:
          `<div class="research-lead">
            <div class="research-lead-copy">
              <p>Gemma 3 能否在生成第一个答案 token 之前，判断自己可能做错一道数学题？我们利用 1B 模型处理提示词时的激活预测失败风险，并据此决定是否将题目交给 4B 模型。</p>
              <dl class="research-metrics">
                <div><dt>GSM8K 答题准确率</dt><dd>75.77%</dd></div>
                <div><dt>调用 4B 的题目比例</dt><dd>31.68%</dd></div>
              </dl>
              <p class="research-note">Raw Last MLP 的开发集目标调用率为 25%。仅使用 1B 模型时，答题准确率为 61.18%。</p>
            </div>
            <figure class="detail-figure project-routing-teaser">
              <a href="./project-resources/before-the-answer/routing-teaser.png?v=20261224-project-gallery-0085" target="_blank" rel="noreferrer">
                <img src="./project-resources/before-the-answer/routing-teaser.png?v=20261224-project-gallery-0085" width="920" height="890" alt="Gemma 3 的失败探针读取原始激活或稀疏特征，并将一道单位换算题转给 4B 模型。1B 回答 0.8 克，4B 给出正确答案 48 克。">
              </a>
              <figcaption>课程报告图 1。原始激活探针将一道 GSM8K 单位换算题转给 4B 模型，答案从 0.8 克纠正为 48 克。</figcaption>
            </figure>
          </div>`,
        dataAndSetup:
          `<p>GSM8K 包含 6,726 道训练题、747 道开发题和 1,319 道官方测试题。我们检查了不同数据划分中标准化后的重复题目。在贪婪解码和 2,048 token 上限下，1B 模型在测试集上的失败率为 38.82%，错误答案与无法解析的答案均计为失败。我们使用 1,000 道 SVAMP 题目评估跨数据集迁移。探针与离线路由结果均取五个随机种子的平均值。</p>`,
        methodDesign:
          `<h3>基于提示词激活的失败预测</h3>
          <p>从 Gemma 3 1B IT 的第 13 个模块后提取 1,152 维残差激活，并与 Gemma Scope 2 中包含 16,384 个潜变量的 JumpReLU 稀疏自编码器（SAE）特征对比。使用逻辑回归、MLP 和 LSTM 探针，比较末尾单个 token、至多 32 个 token 的平均值，以及末尾 32 个 token 的有序序列。Gemma 参数保持冻结。SAE 分别以冻结和联合微调两种方式评估，微调目标结合归一化重构误差和类别平衡的二元交叉熵。</p>
          <h3>选择性模型路由</h3>
          <p>在开发集上为 10%、25% 和 50% 的目标调用率设置风险阈值。提示词预填充后，风险低于阈值时，1B 模型复用 KV 缓存继续生成，否则将题目交给 4B 模型。离线评估复用预先保存的贪婪解码结果，并与 4B 调用次数相同的随机路由对比。</p>
          <h3>针对特定错误的联合消融</h3>
          <p>我们关注两类错误，即用错比较对象或数量的指代错误，以及漏乘每单位对应数量的错误。对每种行为，按微调后 SAE 特征在出现与未出现该错误的合格训练样本中的激活频率差排序。在测试时，分别将末尾提示 token 上排名前 10、20、30 的特征同时置零，并与完整 SAE 重构条件下生成的解答比较。自动评审在不知道实验条件的情况下标注目标错误，数值解析器核对最终答案。</p>`,
        evaluation:
          `<h3>失败预测</h3>
          <p>在探针架构和 token 窗口匹配的各组对比中，原始激活的测试 AUROC 均最高。在五种设置中，微调使四种 SAE 探针的 AUROC 点估计提高。基于末尾 token 原始激活的 MLP 达到 0.7788 AUROC。微调 SAE 的末尾 token 逻辑回归探针在开发集选定的阈值下，分类准确率最高，为 71.98%，其 AUROC 为 0.7712。多数类基线的分类准确率为 61.18%。</p>
          <h3>GSM8K 路由</h3>
          <p>在主要的 25% 开发集目标下，测试集实际调用 4B 的比例为 29.40% 至 31.68%。在 4B 调用次数相同的条件下，三种路由策略的答题准确率均高于随机路由。</p>
          <figure class="research-chart">
            <figcaption>GSM8K 测试集答题准确率</figcaption>
            <ul>
              <li><span>仅用 1B</span><span class="research-bar" style="--value: 61.18%" aria-hidden="true"></span><strong>61.18%</strong></li>
              <li><span>Raw Mean32 MLP</span><span class="research-bar" style="--value: 75.18%" aria-hidden="true"></span><strong>75.18%</strong></li>
              <li class="research-chart-best"><span>Raw Last MLP</span><span class="research-bar" style="--value: 75.77%" aria-hidden="true"></span><strong>75.77%</strong></li>
              <li><span>微调 SAE 末位</span><span class="research-bar" style="--value: 75.39%" aria-hidden="true"></span><strong>75.39%</strong></li>
            </ul>
            <div class="research-chart-scale" aria-hidden="true"><span>0%</span><span>50%</span><span>100%</span></div>
          </figure>
          <details class="research-result-details">
            <summary>查看 4B 调用率及相对随机路由的提升</summary>
            <div class="research-result-table" tabindex="0" role="region" aria-label="GSM8K 路由结果">
              <table>
                <thead>
                  <tr><th scope="col">策略</th><th scope="col">4B 调用率</th><th scope="col">答题准确率</th><th scope="col">相对随机路由提升（百分点）</th></tr>
                </thead>
                <tbody>
                  <tr><td>仅用 1B</td><td>0.00%</td><td>61.18%</td><td>—</td></tr>
                  <tr><td>Raw Mean32 MLP</td><td>30.40%</td><td>75.18%</td><td>+5.19</td></tr>
                  <tr><td>Raw Last MLP</td><td>31.68%</td><td>75.77%</td><td>+5.41</td></tr>
                  <tr><td>微调 SAE 末位逻辑回归</td><td>29.40%</td><td>75.39%</td><td>+5.78</td></tr>
                </tbody>
              </table>
            </div>
          </details>
          <p>与仅使用 1B 相比，Raw Last MLP 的答题准确率提高了 14.59 个百分点，配对自助法估计的 95% 置信区间为 [12.60, 16.62] 个百分点。在单张 A100 上对 48 道题进行在线计时，平均延迟由 15.96 秒降至 10.19 秒，第 95 百分位延迟由 54.70 秒降至 25.49 秒，中位延迟略有上升。</p>
          <h3>迁移至 SVAMP</h3>
          <p>沿用冻结的探针和阈值后，调用 4B 的比例降至 1.74% 至 4.66%，答题准确率从 70.70% 提升至 71.34% 至 71.94%。在主要目标下，相较于同等调用次数的随机路由，优势尚无定论。</p>
          <h3>联合消融</h3>
          <p>置零前 20 个特征时，观察到的两类目标错误降幅最大，指代错误下降 0.49 个百分点，遗漏乘数下降 0.87 个百分点。置零前 30 个特征时，两个实验的整体答题准确率增幅最大，分别为 1.36 和 0.91 个百分点。个别解答中可以看到指代和乘数得到纠正，消融对目标错误的总体影响仍无定论。</p>`,
        decisionTakeaway:
          `<p>提示词激活可以为大小模型之间的推理分配提供信号。原始激活对失败风险有较强的预测能力，任务微调后的稀疏特征则可用于基于阈值的分类和针对具体错误的干预实验。</p>`,
        limitations:
          `<p>研究仅涵盖一对 Gemma 模型和英文数学应用题。其中两个路由候选参考了早期测试集排名。在数据分布变化时，固定阈值可能超出目标调用预算。计时实验仅在单张 A100 上以批大小 1 运行 48 次请求。消融仅涉及一个微调后的 SAE、一层和一个 token 位置。错误标签来自自动评审，实际改变错误状态的配对样本较少。</p>
          <p>详见<a href='https://drive.google.com/file/d/1POuHyX0O67JKpOokRXyNmj8jdwJ4W3y5/view' target='_blank' rel='noreferrer'>CIS 5300 最终课程报告</a>的表 2–7 和附录 C–E。</p>`,
      },
    },
    {
      slug: "trustworthy-rl-llm-reasoning",
      title: "Failure-Aware Reasoning for ARC Tasks",
      subtitle: "ARC Reasoning & Refusal Alignment",
      topic: "Trustworthy AI",
      primaryCategory: "NLP & Large Language Model",
      displayCategories: ["NLP & Large Language Model"],
      tags: ["LLM", "ARC-AGI", "SFT", "DPO", "Evaluation"],
      status: "Completed",
      yearLabel: "2026",
      coverLabel: "ARC Refusal",
      miniDescription:
        "Studies how gpt-4.1-nano handles clean and corrupted ARC tasks, comparing prompting, SFT, balanced SFT, and DPO for reasoning-versus-refusal behavior.",
      resources: [
        {
          label: "GitHub",
          href: "https://github.com/Ricky-S-Gong/arc-llm-robustness-alignment",
        },
        {
          label: "Report",
          href: "./project-resources/trustworthy-rl-llm-reasoning/report.pdf",
        },
        {
          label: "Presentation",
          href: "./project-resources/trustworthy-rl-llm-reasoning/presentation.pptx",
        },
      ],
      sourcePaths: ["/Users/ricky/Desktop/CIS5270/arc-llm-robustness-alignment"],
      sourceTypes: ["github", "report", "presentation", "notebooks", "results"],
      detailType: "in-progress-llm",
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: false,
        methodDesign: true,
        modelPath: true,
        systemPipeline: true,
        mathematicalCore: false,
        evaluation: true,
        decisionTakeaway: false,
        limitations: false,
        nextSteps: true,
      },
    },
    {
      slug: "amazon-food-review-sentiment-analysis",
      title: "Amazon Food Review Sentiment Analysis",
      subtitle: "Customer Feedback Classification",
      topic: "Customer Feedback Analytics",
      primaryCategory: "Machine Learning & Deep Learning",
      displayCategories: ["Machine Learning & Deep Learning", "NLP & Large Language Model"],
      tags: ["Sentiment Analysis", "TF-IDF", "Word2Vec", "Classification", "NLP"],
      status: "Completed",
      yearLabel: "2026",
      coverLabel: "Sentiment Analysis",
      miniDescription:
        "Builds a sentiment classification workflow for customer reviews using feature engineering, NLP representations, and supervised learning.",
      resources: [
        {
          label: "GitHub",
          href: "https://github.com/Ricky-S-Gong/amazon-food-review-sentiment",
        },
        {
          label: "Paper",
          href: "./project-resources/amazon-food-review-sentiment-analysis/paper.pdf",
        },
      ],
      sourcePaths: ["/Users/ricky/Desktop/找工/Data班课/Project-1"],
      sourceTypes: ["readme", "notebook", "paper", "models"],
      detailType: "applied-ml",
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: true,
        methodDesign: false,
        modelPath: true,
        systemPipeline: true,
        mathematicalCore: false,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "pennos",
      title: "PennOS",
      subtitle: "Operating Systems Build",
      topic: "Systems Programming",
      primaryCategory: "Data Systems & Infrastructure",
      displayCategories: ["Data Systems & Infrastructure"],
      tags: ["Operating Systems", "C", "Shell", "Scheduling", "Systems"],
      status: "Completed",
      yearLabel: "2025",
      coverLabel: "Operating System",
      miniDescription:
        "Builds an operating-system-style environment with shell, scheduling, and systems programming components in C.",
      resources: [
        {
          label: "Report",
          href: "./project-resources/pennos/report.pdf",
        },
      ],
      sourcePaths: ["/Users/ricky/Desktop/Penn/CIS5480/jammy/25fa-cis5480-pennos-34"],
      sourceTypes: ["readme", "pdf", "c", "makefile"],
      detailType: "systems-project",
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: false,
        methodDesign: false,
        modelPath: false,
        systemPipeline: true,
        mathematicalCore: false,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
    {
      slug: "penncloud",
      title: "PennCloud",
      subtitle: "Distributed Systems Build",
      topic: "Distributed Infrastructure",
      primaryCategory: "Data Systems & Infrastructure",
      displayCategories: ["Data Systems & Infrastructure"],
      tags: ["Distributed Systems", "C++", "KV Store", "Webmail", "Replication"],
      status: "Completed",
      yearLabel: "2026",
      coverLabel: "Distributed System",
      miniDescription:
        "Builds a distributed cloud-style platform with stateless frontends, webmail, drive, chat, load balancing, and replicated backend storage.",
      resources: [],
      sourcePaths: ["/Users/ricky/Desktop/CIS5050/26sp-CIS5050-Ricky-S-Gong/sp26-cis5050-T04"],
      sourceTypes: ["readme", "md", "pdf", "cc", "h", "py"],
      detailType: "systems-project",
      sections: {
        problemDefinition: true,
        whyItMatters: true,
        dataAndSetup: false,
        methodDesign: false,
        modelPath: false,
        systemPipeline: true,
        mathematicalCore: false,
        evaluation: true,
        decisionTakeaway: true,
        limitations: true,
        nextSteps: true,
      },
    },
  ],
};

const categoryTranslationsZh = {
  "sar-system": {
    title: "SAR 系统",
    description: "搜索、广告与推荐系统项目，聚焦算法原理、评估方法和真实系统中的落地实践。",
  },
  "causal-inference-experimentation": {
    title: "因果推断与实验设计",
    description: "围绕政策评估、行为研究和产品实验，核心任务是清晰识别效应并支持后续行动。",
  },
  "time-series-statistical-modelling": {
    title: "时间序列与统计建模",
    description: "聚焦市场动态、需求变化和结构化统计推断的预测与概率建模项目。",
  },
  "machine-learning-deep-learning": {
    title: "机器学习与深度学习",
    description: "围绕客户信号、转化行为和可解释模型分析展开的预测建模与表征学习工作。",
  },
  "nlp-large-language-model": {
    title: "自然语言处理与大模型",
    description: "涵盖情感分析、检索增强生成、工具调用，以及基于大模型的推理系统等语言相关项目。",
  },
  "data-systems-infrastructure": {
    title: "数据系统与基础设施",
    description: "让计算真正可用的系统构建，从操作系统抽象到分布式存储与服务架构。",
  },
};

const projectTranslationsZh = {
  "sar-cosmos-lab": {
    title: "SAR Cosmos Lab",
    subtitle: "搜索、广告与推荐技术作品集",
    primaryCategory: "SAR 系统",
    coverLabel: "SAR 系统",
    miniDescription: "展示搜索、广告与推荐算法的工作原理、实现与评估方法，以及它们在真实系统中的应用位置。",
    status: "进行中",
    tags: ["搜索", "广告", "推荐", "评估", "系统"],
  },
  "minimum-wage-unemployment": {
    title: "最低工资冲击对失业的影响",
    subtitle: "政策评估",
    primaryCategory: "因果推断与实验设计",
    coverLabel: "面板回归",
    miniDescription: "使用面板数据方法、双重差分和双向固定效应研究最低工资冲击如何影响失业。",
    status: "已完成",
    tags: ["双重差分", "TWFE", "劳动", "政策", "面板数据"],
  },
  "nutrition-label-diet-choices": {
    title: "营养标签教育与健康饮食选择",
    subtitle: "行为选择分析",
    primaryCategory: "因果推断与实验设计",
    coverLabel: "随机对照设计",
    miniDescription: "通过问卷实验和因果处理效应估计，研究营养标签教育是否会改变消费者饮食选择。",
    status: "已完成",
    tags: ["实验设计", "双重差分", "问卷", "健康", "消费者行为"],
  },
  "email-funding-conversion-experiment": {
    title: "邮件投放对入金转化的实验分析",
    subtitle: "金融科技产品实验",
    primaryCategory: "因果推断与实验设计",
    coverLabel: "金融科技实验",
    miniDescription: "设计并分析多臂邮件实验，从实验设计、漏斗分析和产品指标角度理解用户的入金转化行为。",
    status: "已完成",
    tags: ["A/B测试", "实验设计", "金融科技", "漏斗分析", "产品分析"],
  },
  "bgm-focused-task-performance": {
    title: "背景音乐对专注任务的影响",
    subtitle: "行为与专注研究",
    primaryCategory: "因果推断与实验设计",
    coverLabel: "嵌套区组实验",
    miniDescription: "通过受控实验设计和统计建模，检验不同背景音乐条件如何影响专注任务表现。",
    status: "已完成",
    tags: ["实验设计", "混合效应", "方差分析", "行为", "统计"],
  },
  "natural-gas-consumption-forecasting": {
    title: "美国天然气消费预测",
    subtitle: "能源需求预测",
    primaryCategory: "时间序列与统计建模",
    coverLabel: "能源预测",
    miniDescription: "基于能源与宏观经济数据，使用时间序列分析和结构化统计建模预测美国天然气消费。",
    status: "已完成",
    tags: ["时间序列", "预测", "R", "能源", "统计建模"],
  },
  "bayesian-statistical-modeling": {
    title: "用于贝叶斯后验采样的 Metropolis-Hastings",
    subtitle: "贝叶斯计算",
    primaryCategory: "时间序列与统计建模",
    coverLabel: "M-H采样",
    miniDescription: "围绕 Metropolis-Hastings 的提议分布设计、混合行为和收敛诊断展开的贝叶斯计算项目。",
    status: "已完成",
    tags: ["贝叶斯", "MCMC", "后验采样", "统计计算", "Python"],
  },
  "champaign-rental-price-forecasting": {
    title: "Champaign 租金价格预测",
    subtitle: "房地产预测",
    primaryCategory: "时间序列与统计建模",
    coverLabel: "时间序列机器学习",
    miniDescription: "比较回归、稳健回归与 Prophet 等方法，对 Champaign 租金指数进行预测。",
    status: "已完成",
    tags: ["预测", "房地产", "Prophet", "回归", "时间序列"],
  },
  "amazon-food-review-sentiment-analysis": {
    title: "Amazon 食品评论情感分析",
    subtitle: "评论文本建模",
    primaryCategory: "机器学习与深度学习",
    coverLabel: "情感分析",
    miniDescription: "构建大规模 NLP 流程分析 Amazon 食品评论，并将负面评论识别作为核心业务目标。",
    status: "已完成",
    tags: ["NLP", "TF-IDF", "分类", "情感分析", "文本建模"],
  },
  "conversion-rate-modeling-optimization": {
    title: "转化率建模与优化",
    subtitle: "增长分析与建模",
    primaryCategory: "机器学习与深度学习",
    coverLabel: "转化漏斗",
    miniDescription: "结合校准预测、阈值调优和分层行动设计，支持产品和营销中的转化优化决策。",
    status: "已完成",
    tags: ["转化率", "建模", "分类", "增长", "优化"],
  },
  "trm-mechanistic-interpretability": {
    title: "TRM 的机制可解释性研究",
    subtitle: "模型内部机制分析",
    primaryCategory: "机器学习与深度学习",
    coverLabel: "电路与消融研究",
    miniDescription: "通过稀疏特征解释和因果消融分析 Tiny Recursive Model 在 ARC-AGI-1 上的内部行为。",
    status: "已完成",
    tags: ["可解释性", "稀疏自编码器", "消融", "ARC", "模型分析"],
  },
  "llm-powered-churn-analysis-system": {
    title: "LLM 驱动的流失分析系统",
    subtitle: "客户留存分析系统",
    primaryCategory: "自然语言处理与大模型",
    coverLabel: "RAG系统",
    miniDescription: "结合 hybrid retrieval RAG、模型微调和结构化 JSON 输出，构建自然语言流失分析系统。",
    status: "已完成",
    tags: ["LLM", "RAG", "微调", "流失", "预测建模"],
  },
  "before-the-answer": {
    title: "答案生成之前：提示词激活如何揭示数学推理失败",
    subtitle: "宾夕法尼亚大学 · CIS 5300 自然语言处理 · 2026 年秋季",
    primaryCategory: "自然语言处理与大模型",
    coverLabel: "提示词激活探针",
    miniDescription: "利用 Gemma 3 的提示词激活预测数学推理失败，将高风险题目路由至更大的模型，并研究与特定错误相关的稀疏特征。",
    status: "已完成",
    tags: ["LLM", "可解释性", "SAE", "模型路由", "消融"],
  },
  "trustworthy-rl-llm-reasoning": {
    title: "面向 ARC 任务的失败感知推理",
    subtitle: "ARC 推理与拒答对齐",
    primaryCategory: "自然语言处理与大模型",
    coverLabel: "ARC 拒答",
    miniDescription: "比较 gpt-4.1-nano 在干净与损坏 ARC 任务上的 prompting、SFT、平衡 SFT 与 DPO，分析推理能力和拒答行为之间的权衡。",
    status: "已完成",
    tags: ["LLM", "ARC-AGI", "SFT", "DPO", "评估"],
  },
  pennos: {
    title: "PennOS",
    subtitle: "操作系统构建",
    primaryCategory: "数据系统与基础设施",
    coverLabel: "操作系统",
    miniDescription: "用 C 构建带有 shell、调度和系统编程组件的类操作系统环境。",
    status: "已完成",
    tags: ["操作系统", "C", "Shell", "调度", "系统"],
  },
  penncloud: {
    title: "PennCloud",
    subtitle: "分布式云系统",
    primaryCategory: "数据系统与基础设施",
    coverLabel: "分布式系统",
    miniDescription: "围绕无状态前端、复制式键值存储和服务架构集成，构建分布式云系统。",
    status: "已完成",
    tags: ["分布式系统", "云", "键值存储", "Webmail", "复制"],
  },
};

window.projectCatalog.categories = window.projectCatalog.categories.map((category) => ({
  ...category,
  titleZh: categoryTranslationsZh[category.id]?.title || category.title,
  descriptionZh: categoryTranslationsZh[category.id]?.description || category.description,
}));

window.projectCatalog.projects = window.projectCatalog.projects.map((project) => {
  const translation = projectTranslationsZh[project.slug] || {};
  return {
    ...project,
    titleZh: translation.title || project.title,
    subtitleZh: translation.subtitle || project.subtitle,
    primaryCategoryZh: translation.primaryCategory || project.primaryCategory,
    coverLabelZh: translation.coverLabel || project.coverLabel,
    miniDescriptionZh: translation.miniDescription || project.miniDescription,
    statusZh: translation.status || project.status,
    tagsZh: translation.tags || project.tags,
  };
});

// =========================================================================
// CANCER RISK DATASET
// Easily add, modify, or extend cancers and behavioral risk factors below.
// Each entry defines baseline risk, slider step levels, biological mechanisms,
// risk reversibility/mitigation, and academic/medical citations.
// =========================================================================

const CANCER_DATA = [
    {
        id: "lung-cancer",
        name: "Lung Cancer",
        icon: "🫁",
        category: "Respiratory",
        behaviorName: "Cigarette Smoking",
        behaviorUnit: "smoking frequency",
        baselineRiskPct: 1.0, // Lifetime risk in lifetime non-smokers (~1 in 100)
        baselineLabel: "Lifetime Non-Smoker",
        baselineDescription: "Baseline lifetime risk for a person who has never smoked cigarettes (approximately 0.5%–1.3%, driven largely by background radon, ambient air pollution, and genetics).",
        levels: [
            {
                value: 0,
                label: "Never smoked",
                shortLabel: "0 / Never",
                frequencyDetail: "0 cigarettes (Non-smoker)",
                relativeRisk: 1.0,
                description: "Clean baseline. Ciliary escalator clears inhaled particulates; no chronic tobacco carcinogen exposure."
            },
            {
                value: 1,
                label: "1 cigarette / year",
                shortLabel: "1 / yr",
                frequencyDetail: "1 cigarette per year",
                relativeRisk: 1.01,
                description: "Negligible cumulative dose; DNA repair mechanisms generally resolve incidental adducts."
            },
            {
                value: 2,
                label: "1 cigarette / month",
                shortLabel: "1 / mo",
                frequencyDetail: "1 cigarette per month (occasional)",
                relativeRisk: 1.08,
                description: "Extremely low dose, but introduces tobacco-specific nitrosamines (NNK) and PAHs directly to bronchial tissue."
            },
            {
                value: 3,
                label: "1 cigarette / week",
                shortLabel: "1 / wk",
                frequencyDetail: "1 cigarette per week (~52 / year)",
                relativeRisk: 1.40,
                description: "Light intermittent smoking. Studies indicate measurable long-term cardiovascular and cellular damage compared to non-smokers."
            },
            {
                value: 4,
                label: "1 cigarette / day",
                shortLabel: "1 / day",
                frequencyDetail: "1 cigarette per day (~365 / year)",
                relativeRisk: 2.80,
                description: "Low-intensity daily smoking. NIH-AARP and BMJ cohort analyses show smoking 1–4 cigarettes daily nearly triples lifetime lung cancer risk (RR ~2.8×)."
            },
            {
                value: 5,
                label: "10 cigarettes / day",
                shortLabel: "10 / day",
                frequencyDetail: "10 cigarettes per day (Half a pack / day)",
                relativeRisk: 11.0,
                description: "Substantial daily exposure. Severe impairment of mucociliary clearance, chronic inflammation, and persistent DNA adduct formation."
            },
            {
                value: 6,
                label: "1 cigarette / hour",
                shortLabel: "1 / hr (Pack)",
                frequencyDetail: "~16–20 cigarettes / day (1 pack / day during waking hours)",
                relativeRisk: 20.0,
                description: "Standard pack-a-day chronic smoking. Lifetime lung cancer risk surges to approximately 20% (~1 in 5 individuals)."
            },
            {
                value: 7,
                label: "1 every 30 minutes",
                shortLabel: "1 / 30m (2 Packs)",
                frequencyDetail: "~32–40 cigarettes / day (2 packs / day)",
                relativeRisk: 32.0,
                description: "Heavy chronic chain-smoking. Extreme mutagenic load; lifetime risk exceeds 30% (~1 in 3 smokers)."
            }
        ],
        mechanism: "Tobacco smoke contains over 70 recognized carcinogens, notably polycyclic aromatic hydrocarbons (PAHs) like benzo[a]pyrene and tobacco-specific nitrosamines (NNK and NNN). These molecules bind directly to genomic DNA in bronchial epithelial cells, creating covalent DNA adducts that cause characteristic G-to-T transversions in tumor suppressor genes such as TP53 and the KRAS oncogene. Concurrent formaldehyde and acrolein paralyze the cilia, preventing airway clearance.",
        mitigation: "Quitting at any age substantially curtails cumulative excess risk. Within 5 years of cessation, cellular precancerous lesions begin clearing. By 10–15 years post-cessation, an ex-smoker's lung cancer risk drops by approximately 50% relative to continuing smokers.",
        sources: [
            {
                title: "Association of Long-term, Low-Intensity Smoking With All-Cause and Cause-Specific Mortality",
                authors: "Inoue-Choi M, Liao LM, Reyes-Guzman C, et al.",
                journalOrOrg: "JAMA Internal Medicine",
                year: "2017; 177(1):87–95",
                url: "https://pubmed.ncbi.nlm.nih.gov/27918784/"
            },
            {
                title: "Smoking, smoking cessation, and lung cancer in the UK since 1950: combination of national statistics with two case-control studies",
                authors: "Peto R, Darby S, Deo H, et al.",
                journalOrOrg: "BMJ (British Medical Journal)",
                year: "2000; 321(7257):323–329",
                url: "https://www.bmj.com/content/321/7257/323"
            },
            {
                title: "Cancer Facts & Figures & Surveillance, Epidemiology, and End Results (SEER)",
                authors: "American Cancer Society & National Cancer Institute",
                journalOrOrg: "ACS / NCI SEER Database",
                year: "2024",
                url: "https://seer.cancer.gov/statfacts/html/lungb.html"
            }
        ]
    },
    {
        id: "liver-cancer",
        name: "Liver Cancer",
        icon: "🫀",
        category: "Digestive & Hepatic",
        behaviorName: "Alcohol Consumption",
        behaviorUnit: "drinking frequency & volume",
        baselineRiskPct: 0.9, // Baseline lifetime risk for non-drinkers (~1 in 111)
        baselineLabel: "Non-Drinker / Abstinent",
        baselineDescription: "Baseline lifetime risk of hepatocellular carcinoma (HCC) in individuals who consume no alcohol and have no chronic viral hepatitis B/C infection (~0.8%–1.0%).",
        levels: [
            {
                value: 0,
                label: "0 drinks (Abstinent)",
                shortLabel: "0 / None",
                frequencyDetail: "Zero alcohol consumption",
                relativeRisk: 1.0,
                description: "Normal hepatic metabolic baseline; no ethanol-induced oxidative stress or hepatic lipid accumulation."
            },
            {
                value: 1,
                label: "1 drink / month",
                shortLabel: "1 / mo",
                frequencyDetail: "1 standard drink per month (~14g alcohol)",
                relativeRisk: 1.0,
                description: "Negligible effect on hepatocyte turnover; well within typical physiological hepatic clearance limits."
            },
            {
                value: 2,
                label: "1 drink / week",
                shortLabel: "1 / wk",
                frequencyDetail: "1 standard drink per week (~14g alcohol/wk)",
                relativeRisk: 1.05,
                description: "Very light intake. Minimal to no measurable elevation in hepatic oncogenesis."
            },
            {
                value: 3,
                label: "1 drink / day",
                shortLabel: "1 / day (Mod)",
                frequencyDetail: "1 standard drink per day (7 drinks/week; ~14g daily)",
                relativeRisk: 1.20,
                description: "Moderate intake. Mild increase in oxidative burden; generally low absolute risk increase in the absence of viral hepatitis."
            },
            {
                value: 4,
                label: "2–3 drinks / day",
                shortLabel: "2–3 / day",
                frequencyDetail: "2 to 3 drinks per day (14–21 drinks/week; 28–42g daily)",
                relativeRisk: 1.75,
                description: "Above recommended thresholds. Promotes hepatic steatosis (fatty liver), subclinical inflammation, and elevated liver enzymes."
            },
            {
                value: 5,
                label: "4–5 drinks / day",
                shortLabel: "4–5 / day (Heavy)",
                frequencyDetail: "4 to 5 drinks per day (28–35 drinks/week; heavy consumption)",
                relativeRisk: 3.20,
                description: "Heavy chronic drinking. Accelerates alcoholic steatohepatitis and cellular necrosis, markedly accelerating fibrotic scarring."
            },
            {
                value: 6,
                label: "6+ drinks / day",
                shortLabel: "6+ / day (Severe)",
                frequencyDetail: "6 or more drinks per day (Chronic heavy drinking / alcohol abuse)",
                relativeRisk: 8.50,
                description: "High risk of alcoholic cirrhosis. Cirrhotic liver remodeling provides the prime microenvironment for malignant transformation, increasing lifetime HCC risk to ~7%–10%."
            }
        ],
        mechanism: "When ethanol is ingested, it is oxidized in hepatocytes by alcohol dehydrogenase (ADH) into acetaldehyde—a reactive Group 1 carcinogen that forms DNA adducts, inhibits DNA repair, and induces sister chromatid exchanges. Chronic heavy drinking additionally upregulates CYP2E1 enzymes, producing massive reactive oxygen species (ROS) that trigger lipid peroxidation, cytokine release (TNF-alpha), and ongoing hepatocyte necrosis. The subsequent cycle of regenerative cell division and cirrhosis strongly predisposes cells to oncogenic driver mutations.",
        mitigation: "The liver possesses remarkable regenerative capacity. Ceasing heavy alcohol intake stops progressive fibrotic cascade and can reverse steatohepatitis. In patients without advanced irreversible cirrhosis, abstinence significantly reduces long-term liver cancer development.",
        sources: [
            {
                title: "Alcohol consumption and site-specific cancer risk: a comprehensive dose-response meta-analysis",
                authors: "Bagnardi V, Rota M, Botteri E, et al.",
                journalOrOrg: "British Journal of Cancer",
                year: "2015; 112(3):580–593",
                url: "https://pubmed.ncbi.nlm.nih.gov/25422860/"
            },
            {
                title: "Diet, Nutrition, Physical Activity and Liver Cancer (Continuous Update Project)",
                authors: "World Cancer Research Fund / American Institute for Cancer Research",
                journalOrOrg: "WCRF / AICR Expert Report",
                year: "2018",
                url: "https://www.wcrf.org/diet-and-cancer/liver-cancer/"
            },
            {
                title: "IARC Monographs on the Evaluation of Carcinogenic Risks to Humans: Personal Habits (Alcohol Consumption)",
                authors: "IARC Working Group",
                journalOrOrg: "World Health Organization (WHO) IARC Volume 100E",
                year: "2012",
                url: "https://publications.iarc.fr/122"
            }
        ]
    },
    {
        id: "colon-cancer",
        name: "Colorectal Cancer",
        icon: "🥓",
        category: "Gastrointestinal",
        behaviorName: "Processed Meat & Nitrites Consumption",
        behaviorUnit: "dietary frequency & daily intake",
        baselineRiskPct: 3.8, // Lifetime risk in plant-predominant / unprocessed meat baseline (~1 in 26)
        baselineLabel: "Zero Processed Meats",
        baselineDescription: "Baseline lifetime risk of colorectal cancer for an individual consuming no processed meats or dietary nitrites (general US population baseline with typical diet averages ~4.1%–4.3%).",
        levels: [
            {
                value: 0,
                label: "0 / Unprocessed only",
                shortLabel: "0 / None",
                frequencyDetail: "0g/day (Fresh whole foods, poultry/fish, or vegetarian)",
                relativeRisk: 1.0,
                description: "Zero exogenous intake of cured meat nitrites/nitrates. Colonic mucosa is not exposed to meat-curing nitrosating agents."
            },
            {
                value: 1,
                label: "1 serving / month",
                shortLabel: "1 / mo",
                frequencyDetail: "1 serving per month (~1.5g/day avg)",
                relativeRisk: 1.01,
                description: "Minimal occasional intake (e.g. occasional bacon at brunch). Negligible impact on cumulative lifetime colonic mutagenesis."
            },
            {
                value: 2,
                label: "1 serving / week",
                shortLabel: "1 / wk",
                frequencyDetail: "1 serving per week (~7g/day avg; e.g. 1 deli sandwich/week)",
                relativeRisk: 1.04,
                description: "Low consumption. Small, modest increase in exposure to heterocyclic amines and N-nitroso compounds."
            },
            {
                value: 3,
                label: "2–3 servings / week",
                shortLabel: "2–3 / wk",
                frequencyDetail: "2 to 3 servings per week (~20g/day avg; sausage, pepperoni, cold cuts)",
                relativeRisk: 1.08,
                description: "Moderate intake. Common western consumption pattern. Noticeable slight bump in relative risk (+8%)."
            },
            {
                value: 4,
                label: "1 serving / day (~50g)",
                shortLabel: "1 / day (50g)",
                frequencyDetail: "1 standard serving daily (50 grams/day; e.g., 1 hot dog or 2 bacon slices daily)",
                relativeRisk: 1.18,
                description: "Benchmark IARC/WHO threshold: meta-analyses conclude that each 50g daily portion of processed meat elevates colorectal cancer risk by 18% (RR = 1.18)."
            },
            {
                value: 5,
                label: "2 servings / day (~100g)",
                shortLabel: "2 / day (100g)",
                frequencyDetail: "2 servings daily (100 grams/day; e.g. breakfast bacon + deli meat lunch)",
                relativeRisk: 1.39,
                description: "High regular intake. Double benchmark exposure raises relative risk by ~39%, lifting lifetime risk toward ~5.3%."
            },
            {
                value: 6,
                label: "3+ servings / day (~150g+)",
                shortLabel: "3+ / day (150g+)",
                frequencyDetail: "3 or more servings daily (>150 grams/day; heavy cured/processed meat diet)",
                relativeRisk: 1.64,
                description: "Very high intake. Continuous colonic mucosal contact with alkylating N-nitroso compounds and lipid peroxidation products (RR ~1.64×; lifetime risk ~6.2%)."
            }
        ],
        mechanism: "Sodium nitrite and sodium nitrate are added to processed meats (bacon, ham, frankfurters, salami) for preservation and botulism inhibition. During high-temperature cooking and gastrointestinal digestion, nitrites react with secondary amines to form N-nitroso compounds (NOCs) such as nitrosamines and nitrosamides. These NOCs directly alkylate DNA bases (forming O6-methylguanine adducts) in colonic crypt cells. Concurrently, heme iron in red and processed meat catalyzes endogenous nitrosation and generates reactive lipid hydroperoxides that damage the colonic epithelial lining.",
        mitigation: "Reducing or replacing processed meats with fresh fish, poultry, beans, and legumes dramatically reduces colonic NOC concentrations. Concomitant intake of dietary dietary fiber (whole grains, vegetables) dilutes fecal carcinogens, shortens transit time, and produces butyrate—a short-chain fatty acid that fuels healthy colonocytes and induces apoptosis in malignant cells.",
        sources: [
            {
                title: "Carcinogenicity of consumption of red and processed meat",
                authors: "Bouvard V, Loomis D, Guyton KZ, et al. (IARC Monograph Working Group)",
                journalOrOrg: "The Lancet Oncology",
                year: "2015; 16(16):1599–1600",
                url: "https://www.thelancet.com/journals/lanonc/article/PIIS1470-2045(15)00444-1/fulltext"
            },
            {
                title: "Q&A on the carcinogenicity of the consumption of red meat and processed meat",
                authors: "World Health Organization (WHO) / IARC",
                journalOrOrg: "WHO International Statements",
                year: "October 2015",
                url: "https://www.who.int/news-room/questions-and-answers/item/cancer-carcinogenicity-of-the-consumption-of-red-meat-and-processed-meat"
            },
            {
                title: "Diet, Nutrition, Physical Activity and Colorectal Cancer (Continuous Update Project)",
                authors: "World Cancer Research Fund / American Institute for Cancer Research",
                journalOrOrg: "WCRF / AICR Third Expert Report",
                year: "2018",
                url: "https://www.wcrf.org/diet-and-cancer/colorectal-cancer/"
            }
        ]
    }
];

// Current state for active slider positions
const appState = {};
CANCER_DATA.forEach(cancer => {
    // Default to a noticeable comparison step (e.g. step 4 or 0 depending on preset)
    appState[cancer.id] = 0; // Starts at baseline
});

// Helper: Calculate adjusted lifetime risk %
function calculateAdjustedRisk(baseRiskPct, relativeRisk) {
    // Risk formula: adjustedRisk = baseRisk * relativeRisk
    // Cap logically at 95% maximum for theoretical extremes
    const adjusted = baseRiskPct * relativeRisk;
    return Math.min(adjusted, 95.0);
}

// Helper: Format "1 in N" people
function formatOneInN(riskPct) {
    if (riskPct <= 0) return "N/A";
    const n = Math.round(100 / riskPct);
    return `~1 in ${n.toLocaleString()}`;
}

// Helper: Determine risk severity styling
function getRiskLevelClass(riskPct) {
    if (riskPct <= 1.5) return { name: "Low", class: "risk-pill-low" };
    if (riskPct <= 5.0) return { name: "Moderate", class: "risk-pill-moderate" };
    if (riskPct <= 15.0) return { name: "Elevated", class: "risk-pill-high" };
    return { name: "High", class: "risk-pill-severe" };
}

// Render Cards Dynamically from CANCER_DATA array
function renderAllCancerCards() {
    const gridContainer = document.getElementById("cancersGrid");
    if (!gridContainer) return;
    gridContainer.innerHTML = "";

    CANCER_DATA.forEach(cancer => {
        const currentLevelIdx = appState[cancer.id] || 0;
        const currentLevel = cancer.levels[currentLevelIdx];
        const adjustedRisk = calculateAdjustedRisk(cancer.baselineRiskPct, currentLevel.relativeRisk);
        const levelSeverity = getRiskLevelClass(adjustedRisk);
        const maxLevelIdx = cancer.levels.length - 1;

        const card = document.createElement("article");
        card.className = "cancer-card";
        card.id = `card-${cancer.id}`;

        card.innerHTML = `
            <div class="card-header">
                <div class="card-title-group">
                    <div class="cancer-icon-box" aria-hidden="true">${cancer.icon}</div>
                    <div>
                        <h2>${cancer.name}</h2>
                        <div class="card-behavior-tag">Behavior: <strong>${cancer.behaviorName}</strong></div>
                    </div>
                </div>
                <div class="card-category-badge">${cancer.category}</div>
            </div>

            <div class="card-body">
                <!-- Metrics Row -->
                <div class="metrics-row">
                    <div class="metric-box">
                        <div class="metric-label">Baseline Lifetime Risk</div>
                        <div class="metric-value">
                            <span>${cancer.baselineRiskPct.toFixed(1)}%</span>
                        </div>
                        <div class="metric-sub">${formatOneInN(cancer.baselineRiskPct)} people</div>
                    </div>

                    <div class="metric-box highlighted">
                        <div class="metric-label">
                            <span>Estimated Lifetime Risk</span>
                            <span class="risk-level-pill ${levelSeverity.class}" id="pill-${cancer.id}">
                                ${levelSeverity.name}
                            </span>
                        </div>
                        <div class="metric-value">
                            <span id="risk-val-${cancer.id}">${adjustedRisk.toFixed(1)}%</span>
                        </div>
                        <div class="metric-sub" id="one-in-n-${cancer.id}">
                            ${formatOneInN(adjustedRisk)} people
                        </div>
                    </div>

                    <div class="metric-box">
                        <div class="metric-label">Relative Risk Multiplier</div>
                        <div class="metric-value">
                            <span id="rr-val-${cancer.id}">${currentLevel.relativeRisk.toFixed(2)}×</span>
                        </div>
                        <div class="metric-sub" id="increase-sub-${cancer.id}">
                            ${currentLevel.relativeRisk > 1.0 ? `+${Math.round((currentLevel.relativeRisk - 1) * 100)}% increase` : 'Baseline level'}
                        </div>
                    </div>
                </div>

                <!-- Interactive Slider -->
                <div class="slider-container">
                    <div class="slider-header">
                        <span class="slider-label-title">
                            <span>Adjust Exposure:</span>
                        </span>
                        <span class="slider-active-tag" id="active-tag-${cancer.id}">
                            ${currentLevel.label}
                        </span>
                    </div>

                    <div class="slider-control-row">
                        <button class="step-btn" type="button" id="btn-dec-${cancer.id}" aria-label="Decrease exposure" ${currentLevelIdx === 0 ? 'disabled' : ''}>−</button>
                        <div class="range-slider-wrapper">
                            <input 
                                type="range" 
                                class="range-slider" 
                                id="slider-${cancer.id}" 
                                min="0" 
                                max="${maxLevelIdx}" 
                                step="1" 
                                value="${currentLevelIdx}"
                                aria-label="${cancer.name} ${cancer.behaviorName} exposure slider"
                            />
                        </div>
                        <button class="step-btn" type="button" id="btn-inc-${cancer.id}" aria-label="Increase exposure" ${currentLevelIdx === maxLevelIdx ? 'disabled' : ''}>+</button>
                    </div>

                    <div class="slider-ticks" id="ticks-${cancer.id}">
                        ${cancer.levels.map((lvl, idx) => `
                            <span class="slider-tick-item ${idx === currentLevelIdx ? 'active' : ''}" data-idx="${idx}" id="tick-${cancer.id}-${idx}">
                                ${lvl.shortLabel}
                            </span>
                        `).join("")}
                    </div>

                    <div class="slider-level-detail" id="level-detail-${cancer.id}">
                        <strong>${currentLevel.frequencyDetail}:</strong> ${currentLevel.description}
                    </div>
                </div>

                <!-- Linear Risk Magnitude Meter -->
                <div class="visual-comparison-section">
                    <div class="visual-col risk-bar-container">
                        <h4>
                            <span>Risk Magnitude Meter</span>
                            <span id="meter-tag-${cancer.id}" style="color:var(--accent-blue); font-size:0.8rem; font-weight:600">${adjustedRisk.toFixed(1)}%</span>
                        </h4>
                        <div>
                            <div class="risk-bar-track" title="0% to 50% lifetime risk scale">
                                <div class="risk-bar-fill-baseline" id="bar-base-${cancer.id}" style="width: ${(cancer.baselineRiskPct / 50) * 100}%"></div>
                                <div class="risk-bar-fill-added" id="bar-added-${cancer.id}" style="width: ${(adjustedRisk / 50) * 100}%"></div>
                            </div>
                            <div class="risk-bar-markers">
                                <span>0%</span>
                                <span>10%</span>
                                <span>25%</span>
                                <span>50%+</span>
                            </div>
                        </div>

                        <div class="risk-summary-text" id="summary-text-${cancer.id}">
                            At <strong>${currentLevel.label}</strong>, estimated lifetime risk is 
                            <strong>${adjustedRisk.toFixed(1)}%</strong> (${formatOneInN(adjustedRisk)}), compared to a baseline of 
                            <strong>${cancer.baselineRiskPct.toFixed(1)}%</strong>. 
                            ${currentLevel.relativeRisk > 1.0 ? `This represents a <strong>${currentLevel.relativeRisk.toFixed(1)}×</strong> relative risk multiplier.` : 'This is the reference non-exposed baseline.'}
                        </div>
                    </div>
                </div>

                <!-- Deep Dive Collapsible Section -->
                <div class="card-details-toggle">
                    <button class="toggle-details-btn" type="button" id="toggle-btn-${cancer.id}" aria-expanded="false">
                        <span class="toggle-icon">▼</span>
                        <span>Scientific Mechanism, Reversibility & Academic Sources</span>
                    </button>
                    
                    <div class="card-details-drawer" id="drawer-${cancer.id}">
                        <div class="deep-dive-grid">
                            <div class="deep-dive-block">
                                <h5>🔬 Biological Mechanism</h5>
                                <p>${cancer.mechanism}</p>
                            </div>
                            <div class="deep-dive-block">
                                <h5>🛡️ Risk Mitigation & Reversibility</h5>
                                <p>${cancer.mitigation}</p>
                            </div>
                        </div>

                        <div class="sources-block">
                            <h5>📚 Peer-Reviewed Studies & Medical Authorities</h5>
                            <ul class="sources-list">
                                ${cancer.sources.map(src => `
                                    <li class="source-item">
                                        <div>
                                            <strong>${src.title}</strong> — <em>${src.authors}</em>. 
                                            <span>${src.journalOrOrg} (${src.year})</span>
                                            ${src.url ? ` · <a href="${src.url}" target="_blank" rel="noopener noreferrer">View Reference ↗</a>` : ''}
                                        </div>
                                    </li>
                                `).join("")}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;

        gridContainer.appendChild(card);

        // Bind interactive events for this card
        bindCardEvents(cancer);
    });

    // Also update comparison table
    renderComparisonTable();
}

// Bind event listeners for a specific cancer card
function bindCardEvents(cancer) {
    const slider = document.getElementById(`slider-${cancer.id}`);
    const decBtn = document.getElementById(`btn-dec-${cancer.id}`);
    const incBtn = document.getElementById(`btn-inc-${cancer.id}`);
    const toggleBtn = document.getElementById(`toggle-btn-${cancer.id}`);
    const drawer = document.getElementById(`drawer-${cancer.id}`);
    const ticks = document.querySelectorAll(`#ticks-${cancer.id} .slider-tick-item`);

    // Slider change / input
    const onLevelChange = (newIdx) => {
        newIdx = Math.max(0, Math.min(cancer.levels.length - 1, parseInt(newIdx, 10)));
        appState[cancer.id] = newIdx;
        slider.value = newIdx;
        updateCardUI(cancer, newIdx);
        renderComparisonTable();
    };

    slider.addEventListener("input", (e) => onLevelChange(e.target.value));

    // Decrement / Increment buttons
    decBtn.addEventListener("click", () => {
        onLevelChange(appState[cancer.id] - 1);
    });

    incBtn.addEventListener("click", () => {
        onLevelChange(appState[cancer.id] + 1);
    });

    // Clicking tick labels
    ticks.forEach(tick => {
        tick.addEventListener("click", () => {
            const idx = parseInt(tick.getAttribute("data-idx"), 10);
            onLevelChange(idx);
        });
    });

    // Accordion drawer toggle
    toggleBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        toggleBtn.classList.toggle("open", isOpen);
        toggleBtn.setAttribute("aria-expanded", isOpen);
    });
}

// Update UI elements of an individual cancer card smoothly
function updateCardUI(cancer, levelIdx) {
    const currentLevel = cancer.levels[levelIdx];
    const adjustedRisk = calculateAdjustedRisk(cancer.baselineRiskPct, currentLevel.relativeRisk);
    const severity = getRiskLevelClass(adjustedRisk);
    const maxIdx = cancer.levels.length - 1;

    // Elements
    const activeTag = document.getElementById(`active-tag-${cancer.id}`);
    const riskVal = document.getElementById(`risk-val-${cancer.id}`);
    const oneInN = document.getElementById(`one-in-n-${cancer.id}`);
    const rrVal = document.getElementById(`rr-val-${cancer.id}`);
    const increaseSub = document.getElementById(`increase-sub-${cancer.id}`);
    const pill = document.getElementById(`pill-${cancer.id}`);
    const levelDetail = document.getElementById(`level-detail-${cancer.id}`);
    const decBtn = document.getElementById(`btn-dec-${cancer.id}`);
    const incBtn = document.getElementById(`btn-inc-${cancer.id}`);
    const barAdded = document.getElementById(`bar-added-${cancer.id}`);
    const meterTag = document.getElementById(`meter-tag-${cancer.id}`);
    const summaryText = document.getElementById(`summary-text-${cancer.id}`);

    // Update tags and text
    activeTag.textContent = currentLevel.label;
    riskVal.textContent = `${adjustedRisk.toFixed(1)}%`;
    oneInN.textContent = `${formatOneInN(adjustedRisk)} people`;
    rrVal.textContent = `${currentLevel.relativeRisk.toFixed(2)}×`;
    
    if (currentLevel.relativeRisk > 1.0) {
        increaseSub.textContent = `+${Math.round((currentLevel.relativeRisk - 1) * 100)}% increase`;
    } else {
        increaseSub.textContent = "Baseline level";
    }

    // Pill styling
    pill.className = `risk-level-pill ${severity.class}`;
    pill.textContent = severity.name;

    // Detail text
    levelDetail.innerHTML = `<strong>${currentLevel.frequencyDetail}:</strong> ${currentLevel.description}`;

    // Stepper button disabled states
    decBtn.disabled = (levelIdx === 0);
    incBtn.disabled = (levelIdx === maxIdx);

    // Update tick active states
    const tickItems = document.querySelectorAll(`#ticks-${cancer.id} .slider-tick-item`);
    tickItems.forEach((t, i) => {
        t.classList.toggle("active", i === levelIdx);
    });

    // Update progress bar
    barAdded.style.width = `${Math.min(100, (adjustedRisk / 50) * 100)}%`;
    meterTag.textContent = `${adjustedRisk.toFixed(1)}%`;

    // Update summary text
    summaryText.innerHTML = `
        At <strong>${currentLevel.label}</strong>, estimated lifetime risk is 
        <strong>${adjustedRisk.toFixed(1)}%</strong> (${formatOneInN(adjustedRisk)}), compared to a baseline of 
        <strong>${cancer.baselineRiskPct.toFixed(1)}%</strong>. 
        ${currentLevel.relativeRisk > 1.0 ? `This represents a <strong>${currentLevel.relativeRisk.toFixed(1)}×</strong> relative risk multiplier.` : 'This is the reference non-exposed baseline.'}
    `;
}

// Render Comparison Matrix Table
function renderComparisonTable() {
    const tableBody = document.getElementById("comparisonTableBody");
    if (!tableBody) return;
    tableBody.innerHTML = "";

    CANCER_DATA.forEach(cancer => {
        const currentIdx = appState[cancer.id] || 0;
        const currentLevel = cancer.levels[currentIdx];
        const adjustedRisk = calculateAdjustedRisk(cancer.baselineRiskPct, currentLevel.relativeRisk);
        const severity = getRiskLevelClass(adjustedRisk);

        const row = document.createElement("tr");
        row.innerHTML = `
            <td class="comparison-cancer-cell">
                <span aria-hidden="true">${cancer.icon}</span>
                <span>${cancer.name}</span>
            </td>
            <td>${cancer.behaviorName}</td>
            <td>
                <span class="badge" style="color:var(--text-primary); font-weight:600">
                    ${currentLevel.label}
                </span>
            </td>
            <td>
                <strong>${cancer.baselineRiskPct.toFixed(1)}%</strong>
                <span style="font-size:0.75rem; color:var(--text-muted)"> (${formatOneInN(cancer.baselineRiskPct)})</span>
            </td>
            <td>
                <strong style="color: ${adjustedRisk > cancer.baselineRiskPct ? 'var(--risk-severe)' : 'inherit'}">
                    ${adjustedRisk.toFixed(1)}%
                </strong>
                <span style="font-size:0.75rem; color:var(--text-muted)"> (${formatOneInN(adjustedRisk)})</span>
            </td>
            <td>
                <span class="risk-level-pill ${severity.class}">${severity.name}</span>
                <span style="margin-left: 6px; font-weight:700">${currentLevel.relativeRisk.toFixed(2)}×</span>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Preset Handlers
function setupPresetButtons() {
    const presetButtons = document.querySelectorAll(".preset-btn");
    if (!presetButtons.length) return;

    presetButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            presetButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const presetType = btn.getAttribute("data-preset");

            CANCER_DATA.forEach(cancer => {
                let targetIdx = 0;
                const max = cancer.levels.length - 1;

                if (presetType === "baseline") {
                    targetIdx = 0;
                } else if (presetType === "light") {
                    // Step 2 or 3 (e.g. 1/month or 1/week)
                    targetIdx = Math.min(max, 3);
                } else if (presetType === "moderate") {
                    // Step 4 (e.g. 1/day or moderate)
                    targetIdx = Math.min(max, 4);
                } else if (presetType === "heavy") {
                    // Near max
                    targetIdx = max;
                }

                appState[cancer.id] = targetIdx;
                const slider = document.getElementById(`slider-${cancer.id}`);
                if (slider) slider.value = targetIdx;
                updateCardUI(cancer, targetIdx);
            });

            renderComparisonTable();
        });
    });
}

// Initialize on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
    renderAllCancerCards();
    setupPresetButtons();
});

// Theme Toggle
const themeToggle = document.getElementById("themeToggle")
const themeIcon = themeToggle.querySelector(".theme-icon")

// Load saved theme
const savedTheme = localStorage.getItem("theme")
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark")
  themeIcon.textContent = "☀️"
}

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme")
  if (currentTheme === "dark") {
    document.documentElement.removeAttribute("data-theme")
    themeIcon.textContent = "🌙"
    localStorage.setItem("theme", "light")
  } else {
    document.documentElement.setAttribute("data-theme", "dark")
    themeIcon.textContent = "☀️"
    localStorage.setItem("theme", "dark")
  }
})

// Back to Top Button
const backToTopBtn = document.getElementById("backToTop")

// Track last focused element to restore focus after closing modals
let lastActiveElement = null

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add("show")
  } else {
    backToTopBtn.classList.remove("show")
  }
})

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0
  })
})

// Navigation Toggle
const navToggle = document.getElementById("navToggle")
const navMenu = document.getElementById("navMenu")

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")
})

// Show all button (restore full page) - removed as per user request

// Close mobile menu when clicking a link
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
  })
})

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute('href')
    const target = document.querySelector(href)

    if (target) {
      e.preventDefault()
      if (href === '#home') {
        showAllSections()
        window.scrollTo({ top: 0 })
      } else {
        const sectionId = href.substring(1) // Remove the '#' to get section ID
        showOnlySection(sectionId)
      }
      history.replaceState({}, '', href)
    }
    // close mobile menu if open
    if (navMenu && navMenu.classList.contains('active')) navMenu.classList.remove('active')
  })
})

// Show only a single section and hide others
function showOnlySection(sectionId) {
  const sections = Array.from(document.querySelectorAll('section'))
  sections.forEach((sec) => {
    if (sec.id === sectionId) {
      sec.classList.remove('section-hidden')
      sec.setAttribute('aria-hidden', 'false')
      // ensure visible sections scroll to top
      sec.scrollIntoView({ block: 'start' })
    } else {
      sec.classList.add('section-hidden')
      sec.setAttribute('aria-hidden', 'true')
    }
  })

  // update nav active styles
  document.querySelectorAll('.nav-menu a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${sectionId}`)
  })
  // Removed showAllBtn display logic as button was removed

  // Small per-section initialization to make the features functional and focused
  setTimeout(() => {
    try {
      if (sectionId === 'learn') {
        const firstModuleBtn = document.querySelector('#learn .module-card .btn')
        if (firstModuleBtn) firstModuleBtn.focus()
      } else if (sectionId === 'perspectives') {
        // ensure default tab active and focused
        showPerspective('scientists')
        const firstTab = document.querySelector('.perspective-tabs .tab-btn')
        if (firstTab) firstTab.focus()
      } else if (sectionId === 'resources') {
        const firstResLink = document.querySelector('#resources .resource-card a')
        if (firstResLink) firstResLink.focus()
      } else if (sectionId === 'topics') {
        const firstTopicBtn = document.querySelector('#topics .topic-btn')
        if (firstTopicBtn) firstTopicBtn.focus()
      } else if (sectionId === 'home') {
        const heroBtn = document.querySelector('.hero .btn')
        if (heroBtn) heroBtn.focus()
      } else if (sectionId === 'search') {
        const searchInputEl = document.getElementById('searchInput')
        if (searchInputEl) searchInputEl.focus()
      }
    } catch (err) {
      /* ignore focus errors */
    }
  }, 200)
}

// Restore view to show all sections
function showAllSections() {
  document.querySelectorAll('section').forEach((sec) => {
    sec.classList.remove('section-hidden')
    sec.setAttribute('aria-hidden', 'false')
  })
  document.querySelectorAll('.nav-menu a').forEach((a) => a.classList.remove('active'))
  const showAllBtn = document.getElementById('showAllBtn')
  if (showAllBtn) showAllBtn.style.display = 'none'
}

// Handle browser back/forward to show correct section
window.addEventListener('popstate', (e) => {
  const id = location.hash ? location.hash.replace('#', '') : null
  if (id) showOnlySection(id)
  else showAllSections()
})

// Topic Modal Content
const topicContent = {
  health: {
    title: "Human Health Implications",
    content: `
            <h3>Understanding Health Impacts</h3>
            <p>The health implications of GMOs remain one of the most debated topics in food science. Here's what research tells us:</p>

            <h4>Safety Assessments</h4>
            <ul>
                <li>GMO foods undergo rigorous testing before approval by agencies like the FDA, EPA, and USDA</li>
                <li>Major scientific organizations (WHO, FDA, AMA, NAS) consider approved GMOs safe for consumption</li>
                <li>Over 3,000 scientific studies have examined GMO safety, with no evidence of harm in approved products</li>
                <li>GMOs are subject to more extensive testing than conventional crops</li>
            </ul>

            <h4>Potential Concerns</h4>
            <ul>
                <li><strong>Allergenicity:</strong> New proteins could trigger allergic reactions in sensitive individuals</li>
                <li><strong>Antibiotic Resistance:</strong> Some early GMO crops used antibiotic-resistant marker genes, though this is now rare</li>
                <li><strong>Long-term Effects:</strong> Limited multi-generational human studies, though animal studies show no adverse effects</li>
                <li><strong>Nutritional Changes:</strong> Altered nutrient profiles in some crops, both positive (e.g., Golden Rice) and potentially negative</li>
                <li><strong>Gut Microbiome:</strong> Emerging research on how GMOs might affect digestive bacteria</li>
            </ul>

            <h4>Current Research</h4>
            <p>Ongoing studies continue to monitor long-term health effects, with particular focus on gut microbiome impacts, metabolic changes, and potential cumulative effects of GMO consumption. The scientific consensus supports the safety of approved GMOs, but calls for continued monitoring and research.</p>

            <h4>Examples</h4>
            <ul>
                <li><strong>Golden Rice:</strong> Engineered to produce vitamin A, addressing deficiency in developing countries</li>
                <li><strong>Bt Crops:</strong> Produce their own insecticide, reducing need for chemical pesticides</li>
                <li><strong>Concerns:</strong> Potential for unintended allergens, like in the Brazil nut gene incident</li>
            </ul>
        `,
  },
  science: {
    title: "Scientific Ethics",
    content: `
            <h3>Ethical Boundaries in Genetic Engineering</h3>
            <p>The scientific community grapples with fundamental questions about the limits and responsibilities of genetic manipulation.</p>

            <h4>Key Ethical Questions</h4>
            <ul>
                <li>Should we modify organisms at the genetic level, crossing species barriers?</li>
                <li>What are the limits of acceptable genetic changes? Where do we draw the line?</li>
                <li>Who decides what modifications are ethical? Scientists, governments, or society?</li>
                <li>How do we balance innovation and potential risks?</li>
                <li>Is it ethical to patent life forms and genetic sequences?</li>
            </ul>

            <h4>The Precautionary Principle</h4>
            <p>This principle suggests that if an action might cause harm, the burden of proof falls on those taking the action. Applied to GMOs, it means proceeding cautiously when long-term effects are unknown. This is a cornerstone of European GMO policy but criticized by some scientists as overly restrictive.</p>

            <h4>Scientific Responsibility</h4>
            <ul>
                <li>Transparent research and peer review to maintain public trust</li>
                <li>Independence from corporate influence in research funding and design</li>
                <li>Long-term monitoring of environmental and health impacts</li>
                <li>Public engagement and education to inform policy decisions</li>
                <li>Ethical review boards for genetic research projects</li>
            </ul>

            <h4>CRISPR and New Technologies</h4>
            <p>Gene-editing tools like CRISPR raise new ethical questions about "designer babies," human enhancement, and the distinction between therapy and enhancement. These technologies blur lines between treatment and prevention.</p>
        `,
  },
  social: {
    title: "Social Impact",
    content: `
            <h3>GMOs and Society</h3>
            <p>The social implications of GMO technology extend far beyond the laboratory, affecting farmers, communities, and food systems worldwide.</p>

            <h4>Impact on Farmers</h4>
            <ul>
                <li>Seed patents and intellectual property restrictions limit farmers' ability to save and replant seeds</li>
                <li>Dependency on biotechnology companies for seeds and inputs creates economic vulnerability</li>
                <li>Loss of traditional seed-saving practices and heirloom varieties</li>
                <li>Economic pressures and debt cycles, especially in developing countries</li>
                <li>Benefits: Higher yields and reduced pesticide use for some farmers</li>
            </ul>

            <h4>Food Sovereignty</h4>
            <p>Critics argue that GMOs threaten food sovereignty—the right of peoples to define their own food systems. Corporate control of seeds can limit farmers' autonomy and traditional agricultural practices. This is particularly concerning in indigenous communities and developing nations.</p>

            <h4>Global Inequality</h4>
            <ul>
                <li>Access to GMO technology is concentrated in wealthy nations and large agribusinesses</li>
                <li>Developing countries face pressure to adopt GMO crops for export markets</li>
                <li>Traditional farming knowledge and biodiversity are being displaced</li>
                <li>Market access issues for non-GMO farmers in global supply chains</li>
                <li>Potential benefits: Improved nutrition and food security in vulnerable populations</li>
            </ul>

            <h4>Consumer Choice and Labeling</h4>
            <p>The debate over GMO labeling reflects broader questions about consumer rights, informed choice, and the role of government in food regulation. Some see mandatory labeling as essential transparency, while others view it as unnecessary fear-mongering.</p>
        `,
  },
  environment: {
    title: "Environmental Considerations",
    content: `
            <h3>Environmental Impact of GMOs</h3>
            <p>The environmental effects of genetically modified crops are complex and multifaceted, with both potential benefits and risks.</p>

            <h4>Concerns</h4>
            <ul>
                <li><strong>Biodiversity Loss:</strong> Monocultures of GMO crops reduce genetic diversity</li>
                <li><strong>Gene Flow:</strong> Transfer of modified genes to wild relatives, potentially creating "superweeds" or invasive species</li>
                <li><strong>Pesticide Use:</strong> Herbicide-resistant crops have led to increased glyphosate use in some regions</li>
                <li><strong>Resistance:</strong> Pests and weeds developing resistance to Bt toxins and herbicides</li>
                <li><strong>Non-target Effects:</strong> Potential impact on beneficial insects, soil organisms, and ecosystem services</li>
                <li><strong>Soil Health:</strong> Effects on soil microbes and long-term soil fertility</li>
            </ul>

            <h4>Potential Benefits</h4>
            <ul>
                <li>Reduced need for chemical pesticides in Bt crops, benefiting wildlife</li>
                <li>Lower agricultural land requirements through higher yields</li>
                <li>Drought-resistant varieties for climate adaptation and water conservation</li>
                <li>Reduced soil erosion through no-till farming enabled by herbicide-tolerant crops</li>
                <li>Potential for carbon sequestration in soil with certain GMO practices</li>
            </ul>

            <h4>Long-term Monitoring</h4>
            <p>Environmental scientists emphasize the need for ongoing monitoring of GMO crops' ecological impacts, including effects on pollinators, soil health, and ecosystem dynamics. Field studies and modeling are used to assess risks and benefits.</p>

            <h4>Case Studies</h4>
            <ul>
                <li><strong>Monarch Butterflies:</strong> Concerns about Bt corn pollen affecting monarch populations (largely mitigated by buffer zones)</li>
                <li><strong>Roundup Ready Crops:</strong> Increased herbicide use leading to glyphosate-resistant weeds</li>
                <li><strong>Positive Impact:</strong> Bt cotton in China reduced pesticide use by 50-80%</li>
            </ul>
        `,
  },
  policy: {
    title: "Policy & Regulation",
    content: `
            <h3>GMO Regulation and Policy</h3>
            <p>Regulatory approaches to GMOs vary significantly across countries, reflecting different cultural values and risk assessments.</p>

            <h4>Regulatory Frameworks</h4>
            <ul>
                <li><strong>United States:</strong> Product-based regulation focusing on safety, generally permissive. Regulated by FDA, EPA, USDA</li>
                <li><strong>European Union:</strong> Process-based regulation with precautionary approach. Strict approval process and traceability requirements</li>
                <li><strong>Developing Nations:</strong> Varied approaches, often influenced by trade relationships and donor pressure</li>
                <li><strong>China:</strong> Rapid adoption with strong regulatory oversight</li>
                <li><strong>Brazil:</strong> Major producer with evolving regulations</li>
            </ul>

            <h4>Labeling Requirements</h4>
            <p>The debate over GMO labeling centers on consumer rights versus industry concerns:</p>
            <ul>
                <li>Mandatory labeling in 64+ countries and the EU</li>
                <li>Voluntary labeling in the United States (with some state exceptions)</li>
                <li>Arguments for transparency and informed choice</li>
                <li>Industry concerns about stigmatization and increased costs</li>
                <li>Bioengineered food disclosure standard in the US (effective 2022)</li>
            </ul>

            <h4>International Trade</h4>
            <p>GMO regulations affect international trade, with disputes arising over different approval standards and labeling requirements between trading partners. The WTO has addressed some of these issues.</p>

            <h4>Future Policy Directions</h4>
            <ul>
                <li>Gene editing regulation (CRISPR, etc.)</li>
                <li>Climate change adaptation through GMOs</li>
                <li>Global harmonization of standards</li>
                <li>Public participation in regulatory decisions</li>
            </ul>
        `,
  },
  global: {
    title: "Global Perspectives",
    content: `
            <h3>GMOs Around the World</h3>
            <p>Different cultures and nations have adopted vastly different approaches to GMO technology, shaped by their unique contexts and values.</p>

            <h4>Regional Approaches</h4>
            <ul>
                <li><strong>North America:</strong> High adoption rates, especially in commodity crops like corn and soybeans. US and Canada are major producers</li>
                <li><strong>South America:</strong> Major GMO producers, particularly Brazil and Argentina. Soy and corn dominate</li>
                <li><strong>Europe:</strong> Restrictive policies with strong public opposition. Only a few GM crops approved</li>
                <li><strong>Africa:</strong> Mixed adoption; countries like South Africa and Burkina Faso grow Bt cotton. Debates over food security vs. sovereignty</li>
                <li><strong>Asia:</strong> Varied approaches—from China's investment in biotech to India's controversies over Bt cotton</li>
                <li><strong>Australia:</strong> Strict regulations with limited commercial cultivation</li>
            </ul>

            <h4>Food Security Debates</h4>
            <p>Proponents argue GMOs can help feed a growing global population through increased yields and climate resilience. Critics question whether the technology addresses root causes of hunger like poverty, distribution, and access to land and resources.</p>

            <h4>Cultural Considerations</h4>
            <ul>
                <li>Traditional agricultural practices and indigenous knowledge preservation</li>
                <li>Religious views: Some see genetic modification as "playing God"</li>
                <li>Philosophical debates about the relationship between humans and nature</li>
                <li>Trust in scientific institutions and corporations varies by culture</li>
                <li>Historical experiences with colonialism and technology transfer</li>
            </ul>

            <h4>Global Statistics</h4>
            <ul>
                <li>Over 70 countries grow GM crops commercially</li>
                <li>GM crops cover 190 million hectares worldwide (2020)</li>
                <li>Major crops: Soybean (50%), maize (30%), cotton (14%), canola (5%)</li>
                <li>Developing countries account for 54% of global GM crop area</li>
            </ul>
        `,
  },
}

// Modal Functions
function openModal(topic) {
  const modal = document.getElementById("topicModal")
  const modalBody = document.getElementById("modalBody")
  const content = topicContent[topic]

  if (content) {
    // store the element that had focus so we can restore it on close
    lastActiveElement = document.activeElement
  modalBody.innerHTML = `
      <h2 id="modalTitle">${content.title}</h2>
      ${content.content}
    `
    modal.classList.add("active")
    document.body.style.overflow = "hidden"
    // focus first focusable element inside modal
    setTimeout(() => {
      const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
      if (focusable) focusable.focus()
    }, 50)
  }
}

function closeModal() {
  const modal = document.getElementById("topicModal")
  modal.classList.remove("active")
  document.body.style.overflow = "auto"
  // restore focus to the element that opened the modal if available
  try {
    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      lastActiveElement.focus()
    } else {
      const searchInput = document.getElementById('searchInput')
      if (searchInput) searchInput.focus()
    }
  } catch (err) {
    const searchInput = document.getElementById('searchInput')
    if (searchInput) searchInput.focus()
  }
}

// Close modal when clicking outside
document.getElementById("topicModal").addEventListener("click", (e) => {
  if (e.target.id === "topicModal") {
    closeModal()
  }
})

// Perspective Tabs
function showPerspective(perspective) {
  // Remove active class from all tabs and panels
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active")
  })
  document.querySelectorAll(".perspective-panel").forEach((panel) => {
    panel.classList.remove("active")
  })

  // Add active class to selected tab and panel
  // Use the focused element if available, otherwise find the button by data attribute
  const activeBtn = document.querySelector(`.tab-btn[onclick*="${perspective}"]`) || document.activeElement
  if (activeBtn) activeBtn.classList.add("active")
  const panel = document.getElementById(perspective)
  if (panel) panel.classList.add("active")
}

// Quiz Data
const quizQuestions = [
  {
    question: "What does GMO stand for?",
    options: [
      "Genetically Modified Organism",
      "Generally Modified Object",
      "Genetic Modification Operation",
      "Global Modification Order",
    ],
    correct: 0,
    explanation: "GMO stands for Genetically Modified Organism, referring to any organism whose genetic material has been altered using genetic engineering techniques. This process involves inserting genes from one species into another to achieve desired traits. Educational note: GMOs have been used since the 1970s and are distinct from traditional breeding methods. Citation: World Health Organization (WHO) defines GMOs as organisms with modified genetic material through biotechnology (WHO, 2020).",
  },
  {
    question: "Which organization has stated that approved GMO foods are safe to eat?",
    options: [
      "Only small research groups",
      "World Health Organization (WHO)",
      "No scientific organizations",
      "Only biotechnology companies",
    ],
    correct: 1,
    explanation: "The World Health Organization (WHO), along with the FDA, AMA, and National Academies of Sciences, has stated that approved GMOs are safe for human consumption. Educational note: Over 3,000 scientific studies have examined GMO safety, with no evidence of harm in approved products. GMOs undergo rigorous testing before approval. Citation: 'Genetically modified foods are safe' - WHO (2020); 'GMOs are as safe as conventional foods' - National Academies of Sciences, Engineering, and Medicine (2016).",
  },
  {
    question: "What is one of the main ethical concerns about GMOs?",
    options: [
      "They taste different",
      "They are more expensive",
      "Corporate control of seeds and food systems",
      "They grow faster",
    ],
    correct: 2,
    explanation: "Corporate control of seeds through patents and intellectual property is a major ethical concern, potentially limiting farmers' autonomy and traditional practices. Educational note: This raises questions about food sovereignty and access to genetic resources. Critics argue it creates dependency on large corporations and reduces biodiversity. Citation: 'Patented seeds threaten food sovereignty' - ETC Group (2013); 'Corporate control of agriculture' - Friends of the Earth (2021).",
  },
  {
    question: "What percentage of US corn is genetically modified?",
    options: ["About 25%", "About 50%", "About 75%", "About 90%"],
    correct: 3,
    explanation: "Approximately 90% of US corn is genetically modified, making it one of the most widely adopted GMO crops in the United States. Educational note: GM corn often includes traits for pest resistance (Bt) and herbicide tolerance. This high adoption rate reflects the economic benefits for farmers but also raises concerns about monocultures and biodiversity loss. Citation: USDA data shows 92% of US corn acreage planted with GM varieties (USDA, 2022).",
  },
  {
    question: "What is the precautionary principle in relation to GMOs?",
    options: [
      "Always approve new GMOs quickly",
      "Proceed cautiously when long-term effects are unknown",
      "Never use any genetic modification",
      "Only use GMOs in laboratories",
    ],
    correct: 1,
    explanation: "The precautionary principle suggests proceeding cautiously with new technologies when potential risks are unknown, which is a cornerstone of European GMO policy. Educational note: This approach prioritizes prevention of harm over rapid adoption, requiring extensive safety testing and monitoring. It's contrasted with the US's product-based regulation. Citation: 'Precautionary principle in EU GMO policy' - European Commission (2000); 'Risk assessment vs. precaution' - European Food Safety Authority (EFSA, 2021).",
  },
  {
    question: "Which of the following is a potential environmental benefit of some GMOs?",
    options: [
      "Increased pesticide use",
      "Reduced need for chemical pesticides",
      "Loss of biodiversity",
      "Gene flow to wild species",
    ],
    correct: 1,
    explanation: "Bt crops produce their own insecticide, reducing the need for chemical pesticide applications and benefiting wildlife and ecosystems. Educational note: Bt technology targets specific pests, reducing broad-spectrum pesticide use that harms beneficial insects like bees. However, resistance development in pests remains a concern. Citation: 'Bt crops reduce pesticide use by 37%' - PG Economics (2021); 'Environmental benefits of GM crops' - ISAAA (2022).",
  },
  {
    question: "What is Golden Rice designed to address?",
    options: [
      "Vitamin A deficiency",
      "Protein malnutrition",
      "Iron deficiency",
      "Calcium deficiency",
    ],
    correct: 0,
    explanation: "Golden Rice is genetically modified to produce beta-carotene, which the body converts to vitamin A, addressing deficiency in developing countries. Educational note: Vitamin A deficiency affects 250 million children worldwide, causing blindness and weakened immunity. Golden Rice could prevent up to 2 million deaths annually if widely adopted. Citation: 'Golden Rice could save lives' - International Rice Research Institute (IRRI, 2020); 'Biofortification through GMOs' - HarvestPlus (2021).",
  },
  {
    question: "Which region has the most restrictive GMO policies?",
    options: [
      "United States",
      "South America",
      "European Union",
      "China",
    ],
    correct: 2,
    explanation: "The European Union has the most restrictive GMO policies, with process-based regulation and strong public opposition to GM crops. Educational note: EU countries can ban approved GMOs nationally, and public concerns about long-term effects drive policy. This contrasts with the US's permissive approach. Citation: 'EU GMO regulations' - European Commission (2022); 'Public opposition to GMOs in Europe' - Eurobarometer (2020).",
  },
  {
    question: "What is 'gene flow' in relation to GMOs?",
    options: [
      "Movement of modified genes to wild relatives",
      "Flow of genes within the same crop",
      "Transfer of genes to humans",
      "Movement of genes between different GMOs",
    ],
    correct: 0,
    explanation: "Gene flow refers to the transfer of modified genes from GMO crops to wild relatives, potentially creating 'superweeds' or affecting biodiversity. Educational note: This occurs through pollen transfer and can lead to herbicide-resistant wild plants. Containment strategies include buffer zones and sterile seed technologies. Citation: 'Gene flow risks in GM crops' - National Academies of Sciences (2016); 'Managing gene flow' - USDA Biotechnology Risk Assessment (2021).",
  },
  {
    question: "Which of these is NOT a common GMO crop?",
    options: [
      "Corn",
      "Soybeans",
      "Cotton",
      "Wheat",
    ],
    correct: 3,
    explanation: "Wheat is not commonly genetically modified commercially, unlike corn, soybeans, and cotton which are widely grown as GMOs. Educational note: While GM wheat has been developed, market resistance and regulatory hurdles have prevented widespread adoption. Most wheat remains conventionally bred. Citation: 'Global GM crop adoption' - ISAAA (2022); 'GM wheat development' - CIMMYT (2021).",
  },
  {
    question: "What does Bt stand for in Bt crops?",
    options: [
      "Better Technology",
      "Bacillus thuringiensis",
      "Bioengineered Trait",
      "Bacterial Transfer",
    ],
    correct: 1,
    explanation: "Bt stands for Bacillus thuringiensis, a soil bacterium that produces proteins toxic to certain insects, used in GM crops for pest resistance. Educational note: Bt toxin is specific to target pests and breaks down quickly in the environment, making it safer than chemical pesticides. However, pest resistance has emerged in some areas. Citation: 'Bt technology explained' - EPA (2021); 'Bt crops and pest resistance' - Entomological Society of America (2020).",
  },
  {
    question: "Which country grows the most GM crops by area?",
    options: [
      "United States",
      "Brazil",
      "Argentina",
      "China",
    ],
    correct: 0,
    explanation: "The United States grows the most GM crops by area, with corn, soybeans, and cotton being the primary genetically modified crops. Educational note: The US accounts for about 40% of global GM crop area. Brazil and Argentina follow closely, with China focusing on domestic development. Citation: 'Global GM crop statistics' - ISAAA (2022); 'US GM crop acreage' - USDA (2022).",
  },
  {
    question: "What is a potential social concern with GMOs?",
    options: [
      "They grow too slowly",
      "Loss of traditional seed saving practices",
      "They require more water",
      "They taste too sweet",
    ],
    correct: 1,
    explanation: "GMOs can threaten traditional seed saving practices as patented seeds cannot be saved and replanted, affecting farmers' autonomy and cultural practices. Educational note: This creates economic dependency on seed companies and reduces agricultural biodiversity. Indigenous communities are particularly affected. Citation: 'Seed saving and GMOs' - Seed Savers Exchange (2021); 'Impact on traditional farming' - FAO (2020).",
  },
  {
    question: "What technology is opening new ethical debates in genetic modification?",
    options: [
      "Traditional breeding",
      "CRISPR gene editing",
      "Chemical pesticides",
      "Organic farming",
    ],
    correct: 1,
    explanation: "CRISPR gene editing technology allows precise genetic modifications and is raising new ethical questions about human enhancement and the distinction between therapy and enhancement. Educational note: Unlike older GM techniques, CRISPR can edit genes in place, potentially treating genetic diseases. It blurs lines between GMOs and gene therapy. Citation: 'CRISPR ethics' - National Academies of Sciences (2020); 'Gene editing technologies' - WHO (2021).",
  },
  {
    question: "Which of these organizations regulates GMOs in the United States?",
    options: [
      "EPA, FDA, and USDA",
      "WHO and FAO only",
      "Local governments only",
      "Private companies only",
    ],
    correct: 0,
    explanation: "In the United States, GMOs are regulated by three agencies: EPA (environmental impacts), FDA (food safety), and USDA (plant pests and agricultural impacts). Educational note: This coordinated approach ensures comprehensive oversight. The FDA focuses on allergenicity and nutritional changes, while EPA regulates pesticide-producing crops. Citation: 'US GMO regulatory framework' - FDA (2022); 'Coordinated framework for biotechnology' - USDA (2021).",
  },
]

let currentQuestion = 0
let userAnswers = []

function startQuiz() {
  currentQuestion = 0
  userAnswers = []
  showQuizQuestion()
}

function showQuizQuestion() {
  const modal = document.getElementById("quizModal")
  const quizBody = document.getElementById("quizBody")

  if (currentQuestion < quizQuestions.length) {
    const q = quizQuestions[currentQuestion]
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100
    quizBody.innerHTML = `
            <div class="quiz-progress">
                <div class="quiz-progress-bar" style="width: ${progress}%"></div>
            </div>
            <div class="quiz-question">
        <h2 id="quizTitle">Question ${currentQuestion + 1} of ${quizQuestions.length}</h2>
                <h3>${q.question}</h3>
                <div class="quiz-options">
                    ${q.options
                      .map(
                        (option, index) => `
                        <div class="quiz-option" onclick="selectAnswer(${index})">
                            ${option}
                        </div>
                    `,
                      )
                      .join("")}
                </div>
            </div>
        `
    modal.classList.add("active")
    document.body.style.overflow = "hidden"
  } else {
    showQuizResults()
  }
}

function selectAnswer(answerIndex) {
  userAnswers.push(answerIndex)
  currentQuestion++
  showQuizQuestion()
}

function showQuizResults() {
  const quizBody = document.getElementById("quizBody")
  let correctCount = 0

  quizQuestions.forEach((q, index) => {
    if (userAnswers[index] === q.correct) {
      correctCount++
    }
  })

  const percentage = Math.round((correctCount / quizQuestions.length) * 100)

  quizBody.innerHTML = `
        <div class="quiz-result">
      <h2 id="quizTitle">Quiz Complete!</h2>
            <div class="quiz-score">${correctCount} / ${quizQuestions.length}</div>
            <p>You scored ${percentage}%</p>
            <p>${getScoreMessage(percentage)}</p>
            <button class="btn btn-primary" onclick="closeQuiz()">Close</button>
            <button class="btn btn-secondary" onclick="startQuiz()">Retake Quiz</button>
        </div>
    `
}

function getScoreMessage(percentage) {
  if (percentage >= 80) {
    return "Excellent! You have a strong understanding of GMO ethics."
  } else if (percentage >= 60) {
    return "Good job! You're on your way to understanding GMO issues."
  } else {
    return "Keep learning! Review the topics to improve your knowledge."
  }
}

function closeQuiz() {
  const modal = document.getElementById("quizModal")
  modal.classList.remove("active")
  document.body.style.overflow = "auto"
  // restore focus to the element that opened the quiz modal if available
  try {
    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      lastActiveElement.focus()
    } else {
      const searchInput = document.getElementById('searchInput')
      if (searchInput) searchInput.focus()
    }
  } catch (err) {
    const searchInput = document.getElementById('searchInput')
    if (searchInput) searchInput.focus()
  }
}

// Case Studies
function showCaseStudies() {
  const modal = document.getElementById("topicModal")
  const modalBody = document.getElementById("modalBody")

  // store last focused element for focus restore
  lastActiveElement = document.activeElement

  modalBody.innerHTML = `
  <h2 id="modalTitle">Case Studies</h2>
        
        <div style="margin-bottom: 2rem;">
            <h3>Case Study 1: Golden Rice</h3>
            <p><strong>Background:</strong> Golden Rice is genetically modified to produce beta-carotene, addressing vitamin A deficiency in developing countries.</p>
            <p><strong>Ethical Dilemma:</strong> Should we use GMO technology to address malnutrition, or focus on dietary diversity and poverty reduction?</p>
            <p><strong>Consider:</strong> Health benefits vs. corporate control, technological solutions vs. systemic change, cultural acceptance.</p>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3>Case Study 2: Bt Cotton in India</h3>
            <p><strong>Background:</strong> Bt cotton was introduced to reduce pesticide use and increase yields for Indian farmers.</p>
            <p><strong>Ethical Dilemma:</strong> The technology showed initial success but led to farmer debt and controversies over seed costs.</p>
            <p><strong>Consider:</strong> Economic impacts, farmer autonomy, corporate responsibility, traditional farming practices.</p>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3>Case Study 3: Herbicide-Resistant Crops</h3>
            <p><strong>Background:</strong> Crops engineered to resist herbicides allow farmers to control weeds more easily.</p>
            <p><strong>Ethical Dilemma:</strong> Increased herbicide use and resistant "superweeds" have emerged in some areas.</p>
            <p><strong>Consider:</strong> Short-term benefits vs. long-term consequences, environmental impact, sustainable agriculture.</p>
        </div>
    `

  modal.classList.add("active")
  document.body.style.overflow = "hidden"
  setTimeout(() => {
    const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    if (focusable) focusable.focus()
  }, 50)
}

// Timeline
function showTimeline() {
  const modal = document.getElementById("topicModal")
  const modalBody = document.getElementById("modalBody")

  // store last focused element for focus restore
  lastActiveElement = document.activeElement

  modalBody.innerHTML = `
  <h2 id="modalTitle">GMO Timeline</h2>
        
        <div style="border-left: 3px solid var(--color-primary); padding-left: 1.5rem;">
            <div style="margin-bottom: 2rem;">
                <h3>1973</h3>
                <p>First genetically modified organism created using recombinant DNA technology.</p>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3>1982</h3>
                <p>FDA approves first GMO product: human insulin produced by genetically modified bacteria.</p>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3>1994</h3>
                <p>Flavr Savr tomato becomes first GMO food approved for human consumption in the US.</p>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3>1996</h3>
                <p>First GMO crops (soybeans, corn, cotton) commercially planted in the United States.</p>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3>2000</h3>
                <p>Golden Rice developed to address vitamin A deficiency in developing countries.</p>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3>2015</h3>
                <p>FDA approves genetically modified salmon, first GMO animal for human consumption.</p>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3>2016</h3>
                <p>US National Academies report finds GMOs safe but calls for continued monitoring.</p>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3>2020s</h3>
                <p>CRISPR gene editing technology opens new possibilities and ethical debates.</p>
            </div>
        </div>
    `

  modal.classList.add("active")
  document.body.style.overflow = "hidden"
  setTimeout(() => {
    const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    if (focusable) focusable.focus()
  }, 50)
}

// Newsletter Form
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault()
  const emailInput = e.target.querySelector('input[type="email"]')
  const email = emailInput.value.trim()
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    emailInput.focus()
    return alert('Please enter a valid email address.')
  }

  // Show a non-blocking confirmation message
  const confirm = document.createElement('div')
  confirm.className = 'newsletter-confirm'
  confirm.textContent = `Thanks! We'll send updates to ${email}.`
  e.target.appendChild(confirm)
  setTimeout(() => confirm.remove(), 5000)
  e.target.reset()
})

// Scroll animations (simple fade-in effect)
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".topic-card, .module-card, .resource-card, .stat-card")
  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })

  // Build a simple client-side search index
  const searchIndex = []

  // Mapping for topic titles to content keys
  const topicMap = {
    'human health implications': 'health',
    'scientific ethics': 'science',
    'social impact': 'social',
    'environmental considerations': 'environment',
    'policy & regulation': 'policy',
    'global perspectives': 'global'
  }

  // Index topics
  document.querySelectorAll('.topic-card').forEach((card) => {
    const title = card.querySelector('.topic-title')?.textContent || ''
    const desc = card.querySelector('.topic-description')?.textContent || ''
    const topicKey = topicMap[title.toLowerCase()]
    const extraDesc = topicContent[topicKey]?.content || ''
    searchIndex.push({type: 'topic', title, desc: desc + ' ' + extraDesc, el: card, id: title.toLowerCase().replace(/\s+/g, '-')})
  })

  // Index quiz questions
  quizQuestions.forEach((q) => {
    searchIndex.push({type: 'quiz', title: q.question, desc: q.options.join(' ') + ' ' + q.explanation, el: null, id: 'quiz'})
  })

  // Index additional content sections for comprehensive search
  const sectionsToIndex = [
    { selector: '.intro', type: 'content', id: 'intro' },
    { selector: '.hero', type: 'content', id: 'home' },
    { selector: '#learn', type: 'content', id: 'learn' },
    { selector: '#topics', type: 'content', id: 'topics' },
    { selector: '#perspectives', type: 'content', id: 'perspectives' },
    { selector: '#resources', type: 'content', id: 'resources' },
    { selector: '#quiz', type: 'content', id: 'quiz' },
    { selector: '.sources', type: 'content', id: 'sources' },
    { selector: '.footer', type: 'content', id: 'footer' }
  ]

  sectionsToIndex.forEach(({ selector, type, id }) => {
    const el = document.querySelector(selector)
    if (el) {
      const title = el.querySelector('.section-title, h1, h2')?.textContent || ''
      const text = el.textContent || ''
      searchIndex.push({ type, title, desc: text, el, id })
    }
  })

  // Index resources and sections
  document.querySelectorAll('.resource-card').forEach((card) => {
    const title = card.querySelector('h3')?.textContent || ''
    const anchors = Array.from(card.querySelectorAll('a'))
    const items = anchors.map(a => a.textContent).join(' ')
    const firstLink = anchors[0]?.href || null
    searchIndex.push({type: 'resource', title, desc: items, el: card, link: firstLink})
  })

  document.querySelectorAll('.perspective-panel').forEach((panel) => {
    const title = panel.querySelector('h3')?.textContent || ''
    const txt = panel.textContent || ''
    searchIndex.push({type: 'perspective', title, desc: txt, el: panel})
  })

  // Search UI
  const searchInput = document.getElementById('searchInput')
  const searchResults = document.getElementById('searchResults')

  let activeResult = -1

  function renderResults(results) {
    if (!results.length) {
      searchResults.innerHTML = '<div class="search-result-item">No results</div>'
      searchResults.classList.add('show')
      return
    }
    searchResults.innerHTML = results.map((r, i) => {
      const href = r.link ? ` data-link="${r.link}"` : ''
      return `\n      <div class="search-result-item" tabindex="0" data-index="${i}"${href}>${r.title} <span class="result-type">(${r.type})</span></div>\n    `
    }).join('')
    searchResults.classList.add('show')
  }

  function doSearch(query) {
    const q = query.trim().toLowerCase()
    if (!q) {
      searchResults.classList.remove('show')
      return
    }
    const results = searchIndex.filter(item => (item.title + ' ' + item.desc).toLowerCase().includes(q)).slice(0, 8)
    renderResults(results)
    activeResult = -1
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => doSearch(e.target.value))

    // Pressing Enter opens the full search results page
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        const q = searchInput.value.trim()
        if (!q) return
        const results = searchIndex.filter(item => (item.title + ' ' + (item.desc||'')).toLowerCase().includes(q.toLowerCase())).slice(0, 50)
        renderFullSearch(results, q)
        showOnlySection('search')
        history.pushState({ section: 'search' }, '', '#search')
      }
    })

    searchInput.addEventListener('keydown', (e) => {
      const items = Array.from(searchResults.querySelectorAll('.search-result-item'))
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        activeResult = Math.min(activeResult + 1, items.length - 1)
        items[activeResult]?.focus()
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        activeResult = Math.max(activeResult - 1, 0)
        items[activeResult]?.focus()
      } else if (e.key === 'Escape') {
        searchResults.classList.remove('show')
        searchInput.blur()
      }
    })

    // Clicking a dropdown suggestion directly performs the action
    searchResults.addEventListener('click', (e) => {
      const item = e.target.closest('.search-result-item')
      if (!item) return
      const index = parseInt(item.dataset.index)
      const results = searchIndex.filter(it => (it.title + ' ' + (it.desc||'')).toLowerCase().includes(searchInput.value.toLowerCase())).slice(0, 8)
      const target = results[index]
      if (!target) return

      // Hide dropdown
      searchResults.classList.remove('show')

      // Perform direct action based on type
      if (target.type === 'resource' && target.link) {
        window.open(target.link, '_blank', 'noopener')
      } else if (target.type === 'topic' && target.id) {
        openModal(target.id)
      } else if (target.el) {
        // Show all sections first if needed
        showAllSections()
        // Scroll to element
        target.el.scrollIntoView({ block: 'start' })
      }

      // Clear search input
      searchInput.value = ''
      searchInput.blur()
    })

    // keyboard activation for focused result
    searchResults.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.target.click()
      } else if (e.key === 'Escape') {
        searchResults.classList.remove('show')
        searchInput.focus()
      }
    })
  }

  // Render full search results on the search page
  function renderFullSearch(results, query) {
    const container = document.getElementById('fullSearchResults')
    const titleEl = document.querySelector('#search .section-title')
    if (titleEl) titleEl.textContent = `Search Results for "${escapeHtml(query)}"`
    if (!container) return
    if (!results.length) {
      container.innerHTML = `<div class="full-search-item">No results found for "${escapeHtml(query)}"</div>`
      return
    }
    container.innerHTML = results.map((r, i) => `
      <div class="full-search-item">
        <div class="result-title">${escapeHtml(r.title)} <span class="result-type">(${r.type})</span></div>
        ${r.link ? `<a class="result-link" href="${r.link}" target="_blank" rel="noopener">Open resource</a>` : ''}
        <div class="result-excerpt">${escapeHtml((r.desc||'').slice(0,300))}${(r.desc&&r.desc.length>300)?'...':''}</div>
        <div style="margin-top:8px;"><button class="btn" data-index="${i}" data-type="${r.type}" ${r.id?`data-id="${r.id}"`:''}>View</button></div>
      </div>
    `).join('')

    // Attach handlers to View buttons
    container.querySelectorAll('button[data-index]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        const idx = Number(btn.dataset.index)
        const target = results[idx]
        if (!target) return
        if (target.type === 'resource' && target.link) window.open(target.link, '_blank', 'noopener')
        else if (target.type === 'topic' && target.id) openModal(target.id)
        else if (target.el) target.el.scrollIntoView({ block: 'start' })
      })
    })
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (s) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))
  }

  // Global ESC handling for modals and search
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // close modals
      closeModal()
      closeQuiz()
      if (searchResults) searchResults.classList.remove('show')
    }
  })
})

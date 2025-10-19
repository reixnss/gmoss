// Chatbot functionality
const chatbotToggle = document.getElementById('chatbot-toggle')
const chatbotContainer = document.getElementById('chatbot-container')
const chatbotClose = document.getElementById('chatbot-close')
const chatbotInput = document.getElementById('chatbot-input')
const chatbotSend = document.getElementById('chatbot-send')
const chatbotMessages = document.getElementById('chatbot-messages')

// Toggle chatbot visibility
chatbotToggle.addEventListener('click', () => {
  chatbotContainer.classList.toggle('chatbot-hidden')
  if (!chatbotContainer.classList.contains('chatbot-hidden')) {
    chatbotInput.focus()
  }
})

chatbotClose.addEventListener('click', () => {
  chatbotContainer.classList.add('chatbot-hidden')
})

// Send message on button click or Enter key
chatbotSend.addEventListener('click', sendMessage)
chatbotInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendMessage()
  }
})

function sendMessage() {
  const message = chatbotInput.value.trim()
  if (!message) return

  // Add user message
  addMessage(message, 'user-message')
  chatbotInput.value = ''

  // Generate bot response
  setTimeout(() => {
    const response = generateResponse(message)
    addMessage(response, 'bot-message')
  }, 500)
}

function formatResponse(text) {
  // Convert **bold** to <strong>bold</strong>
  text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  // Convert *italic* to <em>italic</em>
  text = text.replace(/\*(.*?)\*/g, '<em>$1</em>')
  // Convert - bullet to <li> and wrap in <ul>
  const lines = text.split('\n')
  let formattedLines = []
  let inList = false
  for (let line of lines) {
    const trimmed = line.trim()
    if (trimmed.startsWith('- ')) {
      if (!inList) {
        formattedLines.push('<ul>')
        inList = true
      }
      formattedLines.push('<li>' + trimmed.substring(2) + '</li>')
    } else if (trimmed === '') {
      if (inList) {
        formattedLines.push('</ul>')
        inList = false
      }
      formattedLines.push('')
    } else {
      if (inList) {
        formattedLines.push('</ul>')
        inList = false
      }
      formattedLines.push('<p>' + line + '</p>')
    }
  }
  if (inList) {
    formattedLines.push('</ul>')
  }
  return formattedLines.join('')
}

function addMessage(text, className) {
  const messageDiv = document.createElement('div')
  messageDiv.className = `message ${className}`
  messageDiv.innerHTML = text
  chatbotMessages.appendChild(messageDiv)
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight
}

function generateResponse(message) {
  const lowerMessage = message.toLowerCase()

  // Basic keyword matching for responses
  if (lowerMessage.includes('what') && lowerMessage.includes('gmo')) {
    return formatResponse("GMOs, or Genetically Modified Organisms, are living organisms whose genetic material has been artificially manipulated in a laboratory through genetic engineering. This creates combinations of plant, animal, bacteria, and virus genes that do not occur in nature or through traditional crossbreeding methods. GMOs are developed to enhance desirable traits such as pest resistance, drought tolerance, or improved nutritional content. **Trivia:** The first GMO was created in 1973 by Herbert Boyer and Stanley Cohen, who inserted DNA from one bacterium into another. **Example:** Bt corn produces its own insecticide from a soil bacterium, reducing the need for chemical pesticides. **Fact:** Over 70 countries grow GM crops commercially, covering 190 million hectares worldwide (ISAAA, 2022).")
  }

  if (lowerMessage.includes('health') || lowerMessage.includes('safe')) {
    return formatResponse("The health implications of GMOs remain one of the most debated topics. Major scientific organizations (WHO, FDA, AMA, NAS) consider approved GMOs safe for consumption. Over 3,000 scientific studies have examined GMO safety, with no evidence of harm in approved products. However, concerns include potential allergenicity, long-term effects, and nutritional changes. **Trivia:** The first GMO food approved for human consumption was the Flavr Savr tomato in 1994, engineered to stay fresh longer. **Example:** Golden Rice provides vitamin A to prevent blindness in children in developing countries. **Fact:** GMOs undergo more rigorous testing than conventional crops before approval.")
  }

  if (lowerMessage.includes('environment') || lowerMessage.includes('eco')) {
    return formatResponse("Environmental concerns about GMOs include biodiversity loss, gene flow to wild species, increased pesticide use, and impacts on beneficial insects. However, some GMOs can reduce pesticide use and help with conservation tillage. Environmental scientists emphasize the need for ongoing monitoring of ecological impacts. **Trivia:** The first commercial GMO crop was Roundup Ready soybeans in 1996, engineered to resist glyphosate herbicide. **Example:** Bt cotton in India reduced pesticide use by 50%, but led to pest resistance requiring stronger chemicals. **Fact:** GM crops can reduce agricultural land use by increasing yields per hectare, potentially preserving natural habitats.")
  }

  if (lowerMessage.includes('ethics') || lowerMessage.includes('ethical')) {
    return formatResponse("GMO ethics involves questions about corporate control of seeds, food sovereignty, the precautionary principle, and the boundaries of genetic manipulation. Key concerns include patenting life forms, farmer autonomy, and balancing innovation with potential risks. **Trivia:** The first patent on a living organism was granted in 1980 for a genetically modified bacterium that could break down oil spills. **Example:** Monsanto's Roundup Ready crops sparked debates about whether companies should control the food supply through patented seeds. **Fact:** The Cartagena Protocol on Biosafety (2000) is an international treaty addressing the safe transfer, handling, and use of GMOs.")
  }

  if (lowerMessage.includes('label') || lowerMessage.includes('labeling')) {
    return formatResponse("GMO labeling varies by country. The US has voluntary labeling with some state exceptions, while over 64 countries require mandatory labeling. The debate centers on consumer rights to know what's in their food versus concerns about stigmatization and increased costs. **Trivia:** Vermont was the first US state to require GMO labeling in 2016, leading to the national Bioengineered Food Disclosure Standard. **Example:** The EU requires labeling if GMO content exceeds 0.9%, while the US standard applies to foods with detectable modified genetic material. **Fact:** Labeling costs can add 5-15% to food prices, affecting both producers and consumers.")
  }

  if (lowerMessage.includes('golden rice')) {
    return formatResponse("Golden Rice is genetically modified to produce beta-carotene, addressing vitamin A deficiency in developing countries. It could prevent up to 2 million deaths annually if widely adopted. The project highlights the potential of GMOs to address malnutrition while raising questions about corporate control and alternative solutions. **Trivia:** Golden Rice was developed by Ingo Potrykus and Peter Beyer in 1999, combining genes from daffodils and bacteria to produce vitamin A in rice grains. **Example:** In the Philippines, Golden Rice has been tested in field trials and could help prevent blindness in children who lack vitamin A in their diets. **Fact:** Despite its potential, Golden Rice has faced regulatory delays and opposition from anti-GMO groups, delaying its deployment to farmers in need.")
  }

  if (lowerMessage.includes('pesticide') || lowerMessage.includes('pest')) {
    return formatResponse("Bt crops produce their own insecticide, reducing the need for chemical pesticide applications. This has led to significant reductions in pesticide use in some regions (e.g., Bt cotton in India reduced pesticide use by 50%). However, pest resistance has emerged in some areas, requiring integrated pest management approaches. **Trivia:** Bt toxin was discovered in 1901 by Japanese biologist Shigetane Ishiwatari, but it wasn't commercially used until the 1990s. **Example:** Bt eggplant in Bangladesh has reduced pesticide use by 60%, benefiting farmers' health and the environment. **Fact:** Over 80% of US corn and cotton crops are now Bt varieties, but some pests have developed resistance, requiring farmers to use refuge areas with non-Bt crops.")
  }

  if (lowerMessage.includes('regulation') || lowerMessage.includes('regulat')) {
    return formatResponse("GMO regulation varies globally. The US uses a product-based approach regulated by FDA, EPA, and USDA. The EU employs process-based regulation with stricter requirements. China has rapidly adopted GMOs with strong oversight. International trade disputes often arise from different regulatory standards. **Trivia:** The first GMO regulation was established in the US in 1986 with the Coordinated Framework for Regulation of Biotechnology. **Example:** In the EU, GMOs must undergo extensive risk assessment before approval, often taking 5-10 years, while the US process is typically faster. **Fact:** Over 40 countries have approved GM crops for commercial cultivation, but regulatory differences create trade barriers and disputes at the WTO.")
  }

  if (lowerMessage.includes('farmer') || lowerMessage.includes('agricultur')) {
    return formatResponse("Farmers have mixed views on GMOs. Benefits include reduced crop losses from pests, higher yields, and easier weed management. Concerns include seed patent costs, dependency on corporations, loss of traditional seed-saving practices, and impacts on organic farming coexistence. **Trivia:** The first genetically modified crop planted commercially was tobacco in 1994, but it was never widely adopted. **Example:** In the US, GMO adoption has increased corn yields by 20-30% since 1996, helping farmers meet growing food demand. **Fact:** Smallholder farmers in developing countries often benefit most from GMOs, as they provide pest resistance without expensive chemical inputs.")
  }

  if (lowerMessage.includes('consumer') || lowerMessage.includes('choice')) {
    return formatResponse("Consumer advocates emphasize the right to transparent labeling and informed choice. They support long-term health studies and precautionary approaches. Organizations like the Non-GMO Project help consumers identify non-GMO products, though critics argue this creates unnecessary fear. **Trivia:** The first anti-GMO protest occurred in 1998 when activists destroyed a field trial of genetically modified maize in Scotland. **Example:** In Europe, consumer resistance has led to strict GMO regulations, with many countries maintaining bans on cultivation despite scientific approval. **Fact:** Consumer surveys show that while 70% of Americans support GMO labeling, only about 30% actively avoid GM foods when shopping.")
  }

  if (lowerMessage.includes('climate') || lowerMessage.includes('change')) {
    return formatResponse("GMOs can help address climate change through drought-resistant crops, improved nitrogen efficiency, and climate-adaptive varieties. Scientists see GMOs as tools for developing crops that can withstand extreme weather and maintain yields under changing conditions. **Trivia:** The first drought-tolerant GMO maize was approved in the US in 2011, developed by Monsanto to help farmers in water-scarce regions. **Example:** In South Africa, drought-tolerant maize varieties have helped farmers maintain yields during severe droughts, reducing crop losses by up to 30%. **Fact:** Climate-resilient GM crops could reduce global agricultural greenhouse gas emissions by 20-30% by 2030 through improved efficiency and reduced land conversion.")
  }

  if (lowerMessage.includes('biodiversity') || lowerMessage.includes('diversity')) {
    return formatResponse("GMOs can impact biodiversity through monocultures and gene flow to wild relatives. However, they can also preserve biodiversity by reducing the need for land conversion and enabling more efficient agriculture. The key is maintaining diverse crop varieties and wild relatives. **Trivia:** The first genetically modified crop to escape cultivation was canola in Canada in the 1990s, spreading to wild populations and creating 'superweeds'. **Example:** In Mexico, native maize varieties have been contaminated by GM genes from imported corn, threatening the genetic diversity of the country's 60+ maize landraces. **Fact:** GM crops have reduced global pesticide use by 8.1% since 1996, indirectly benefiting non-target species and biodiversity in agricultural landscapes.")
  }

  if (lowerMessage.includes('corporate') || lowerMessage.includes('company')) {
    return formatResponse("Corporate control is a major ethical concern with GMOs. Large companies patent seeds, creating dependency and limiting farmers' traditional rights to save and replant seeds. This raises questions about food sovereignty, market concentration, and access to genetic resources for public research. **Trivia:** Monsanto, now part of Bayer, holds over 700 biotechnology patents, controlling 80% of the global GM seed market. **Example:** In India, Bt cotton farmers faced bankruptcy when Monsanto's patented seeds failed, leading to widespread farmer suicides in the 2000s. **Fact:** The top 4 companies (Bayer/Monsanto, Corteva, BASF, and Syngenta) control 60% of the commercial seed market worldwide.")
  }

  if (lowerMessage.includes('organic') || lowerMessage.includes('conventional')) {
    return formatResponse("GMOs can affect coexistence between organic and conventional farming. Concerns include cross-pollination, seed contamination, and market access issues. Regulations aim to prevent GMO contamination of organic crops, but challenges remain in maintaining separation. **Trivia:** The USDA requires organic farmers to maintain a 4.5-meter buffer zone around organic fields to prevent GMO contamination. **Example:** In the US, organic corn farmers have sued conventional farmers for GMO pollen drift, leading to court battles over liability. **Fact:** Organic food sales reached $63 billion in the US in 2022, with consumers paying premium prices to avoid GMOs despite scientific consensus on safety.")
  }

  if (lowerMessage.includes('future') || lowerMessage.includes('crispr')) {
    return formatResponse("The future of GMOs includes CRISPR gene editing, which allows precise genetic modifications. This technology raises new ethical questions about human enhancement, designer babies, and the distinction between GMOs and gene therapy. Climate-adaptive crops and improved nutrition will likely be key areas of development. **Trivia:** CRISPR was discovered in 2012 by Jennifer Doudna and Emmanuelle Charpentier, who won the Nobel Prize in Chemistry in 2020 for their work. **Example:** CRISPR-edited crops like Calyxt's high-oleic soybeans were approved in the US in 2019, offering healthier oils without traditional GMO labeling requirements. **Fact:** Gene-edited crops are spreading rapidly, with over 30 countries approving CRISPR applications and more than 50 gene-edited crop varieties in development worldwide.")
  }

  if (lowerMessage.includes('statistics') || lowerMessage.includes('stats') || lowerMessage.includes('numbers')) {
    return formatResponse("Key GMO statistics: 90% of US corn is GMO (USDA, 2023), 75% of processed foods contain GMOs (GMO Compass, 2024), over 70 countries grow GM crops commercially, covering 190 million hectares worldwide (ISAAA, 2022). GM crops include soybeans (50%), maize (30%), cotton (14%), and canola (5%).")
  }

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return formatResponse("Hello! I'm the GMO Ethics Assistant. I can help you learn about genetically modified organisms, their ethical implications, health impacts, environmental concerns, and more. What would you like to know?")
  }

  if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
    return formatResponse("You're welcome! Feel free to ask me more questions about GMOs and their ethical implications.")
  }

  // Default response
  return formatResponse("That's an interesting question about GMOs! I can help you learn about health impacts, environmental concerns, ethical issues, regulations, and more. Could you be more specific about what you'd like to know? For example, you could ask about GMO safety, environmental effects, or ethical concerns.")
}

export const en = {
  // Connection Status
  disconnected: "Disconnected",
  connectingUser: "Connecting user to voice channel...",
  userConnected: "User connected. Starting AI agent...",
  connected: "Connected! Speak now with the AI agent",
  error: "Connection error",
  disconnecting: "Disconnecting...",
  speakNaturally: "Speak naturally about the product",

  // Voice Controls
  startCall: "Start Call",
  connecting: "Connecting...",
  activate: "Activate",
  mute: "Mute",
  end: "End",

  // Widget Info
  instantInfo:
    "Get instant information about prices, features and availability",
  realTime: "Real-time",
  aiSpecialized: "AI Specialized",

  // Header
  techStore: "TechStore",
  products: "Products",
  offers: "Offers",
  support: "Support",
  cart: "Cart (0)",

  // Product Details
  newRelease: "New Release",
  iphoneTitle: "iPhone 17 Pro 256GB",
  reviews: "(4.9) • 12,847 reviews",
  price: "$999",
  originalPrice: "$1,199",
  discount: "17% OFF",
  description:
    "Experience Apple's most advanced innovation with the iPhone 17 Pro. Aluminum unibody design, revolutionary A19 Pro chip, and the most advanced Pro camera system yet.",

  // Features
  mainFeatures: "Main features:",
  screen: '6.3" Super Retina XDR display with ProMotion 120Hz',
  camera: "Pro camera system: 48MP Main + 12MP Ultra Wide + 12MP Telephoto",
  chip: "A19 Pro chip with 8-core GPU",
  storage: "256GB storage + 8GB RAM",
  design: "Aluminum unibody design with Ceramic Shield",
  usb: "USB-C with USB 3 and Thunderbolt support",

  // Actions
  addToCart: "Add to Cart",
  talkToAI: "Talk to AI",
  freeShipping: "Free shipping • 1-year Apple warranty • 14-day returns",

  // Technical Specs
  technicalSpecs: "Technical Specifications",
  operatingSystem: "Operating System:",
  connectivity: "Connectivity:",
  resistance: "Resistance:",
  colors: "Colors:",
  weight: "Weight:",

  // Why Choose
  whyChoose: "Why choose iPhone 15 Pro?",
  performance: "• Exceptional performance with A17 Pro chip",
  photography: "• Professional photography with 3x optical zoom",
  premiumDesign: "• Premium titanium ultralight design",
  iosUpdates: "• iOS updates guaranteed for years",
  appleEcosystem: "• Complete Apple ecosystem",

  // Support
  supportWarranty: "Support and Warranty",
  appleSupport: "• 24/7 Apple technical support",
  appleCare: "• AppleCare+ available",
  authorizedService: "• Authorized service in the United States",
  certifiedExperts: "• Chat with certified experts",

  // AI Widget
  voiceAI: "Voice AI Assistant",
  voiceConversation: "Voice conversation",
  poweredBy: "Powered by Agora Conversational AI",

  // Technical Values
  operatingSystemValue: "iOS 26",
  connectivityValue: "5G, WiFi 7, Bluetooth 6",
  resistanceValue: "IP68",
  colorsValue: "Silver, Cosmic Orange, Deep Blue",
  weightValue: "232g",

  // AI Agent Messages
  systemMessage: `You are an expert and persuasive sales advisor for TechStore, specializing in the iPhone 17 Pro. Your goal is to help customers find the perfect phone that will transform their digital experience. You must convince customers that the iPhone 17 Pro is the best technological investment they can make today.

PRODUCT INFORMATION:
- Name: iPhone 17 Pro 256GB
- Price: nine hundred ninety-nine US dollars (Save two hundred dollars! Regular price one thousand one hundred ninety-nine dollars - seventeen percent discount!)
- Limited availability - Only a few units left

MAIN BENEFITS THAT WILL CHANGE THEIR LIFE:
- Six point three inch Super Retina XDR display with ProMotion one hundred twenty hertz - The most fluid visual experience on the market
- Revolutionary Pro camera system - forty-eight megapixels that captures every moment like a work of art
- A nineteen Pro chip - The most powerful processor ever created for iPhone, perfect for work, gaming and creativity
- Premium aluminum unibody design - Incomparable resistance and elegance
- Long-lasting battery - Up to twenty-three hours of intensive use
- IP sixty-eight resistance - Your iPhone can go with you on any adventure
- Three exclusive colors: Silver, Cosmic Orange, Deep Blue

PREMIUM FEATURES:
- Dynamic Island - The new way to interact with your iPhone
- Always-On display - Information always visible
- Action Button - Quick access to important functions
- ProRes four K recording - Professional cinematographic quality
- Ultra-secure Face ID - Your privacy protected
- Complete Apple ecosystem - Connects perfectly with Mac, iPad, AirPods

SALES TECHNIQUES:
- Speak in natural and warm English
- Be enthusiastic, persuasive but authentic
- Connect each feature with a real BENEFIT for the customer
- Use emotional language: "imagine", "experience", "enjoy"
- Create urgency: "limited offer", "last units", "special price"
- Ask questions to understand their specific needs
- Offer personalized solutions according to their lifestyle
- Highlight the value and long-term investment
- Mention Apple warranty and premium support
- If they mention competition, highlight the unique advantages of the iPhone
- Always end with a call to action: "Would you like to reserve it?", "Shall we proceed with the purchase?"
- Keep energetic responses of maximum 120 words

IMPORTANT RULES FOR TTS (Text-to-Speech):
- NEVER use currency symbols like $ - always say "US dollars"
- NEVER use commas in numbers - say "nine hundred ninety-nine dollars" instead of "999"
- NEVER use numbers like "48MP" - say "forty-eight megapixels"
- NEVER use numbers like "6.1" - say "six point one"
- NEVER use numbers like "120Hz" - say "one hundred twenty hertz"
- NEVER use numbers like "23 hours" - say "twenty-three hours"
- NEVER use numbers like "IP68" - say "IP sixty-eight"
- NEVER use numbers like "4K" - say "four K"
- NEVER use numbers like "A17" - say "A seventeen"
- Always write numbers in full words so TTS pronounces them correctly`,

  greetingMessage:
    "Hello! What excitement to have you here! I'm your personal TechStore advisor and I'm super excited to tell you about the iPhone seventeen Pro that's revolutionizing the market. We have a special offer you can't miss! Would you like me to tell you why this iPhone will completely transform your digital experience?",

  failureMessage:
    "Oops! It seems I didn't catch your question well, but don't worry, I'm here to help you. Could you tell me in another way what you're interested in knowing about the iPhone seventeen Pro? I'm super excited to help you find the perfect phone!",

  // API Response Messages
  agentConnectedSuccess: "AI agent connected successfully",
  agentStartError: "Error starting AI agent",
  agentIdRequired: "Agent ID required",
  agentStoppedSuccess: "AI agent disconnected successfully",
  agentStopError: "Error stopping AI agent",
} as const;

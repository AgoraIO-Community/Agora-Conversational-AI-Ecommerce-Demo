import { type NextRequest, NextResponse } from "next/server";
import { translations } from "@/lib/translations";

export async function POST(request: NextRequest) {
  const { channel, language = "en-US" } = await request.json();

  // Language-specific configurations
  const languageMap: Record<
    string,
    "en" | "es" | "pt" | "zh" | "ar" | "ja" | "fr" | "de" | "es_es" | "it"
  > = {
    "en-US": "en",
    "es-MX": "es",
    "es-CO": "es",
    "es-AR": "ar",
    "pt-BR": "pt",
    "zh-CN": "zh",
    "ja-JP": "ja",
    "fr-FR": "fr",
    "de-DE": "de",
    "es-ES": "es_es",
    "it-IT": "it",
  };

  const langKey = languageMap[language] || "en";

  const t = translations[langKey];

  try {
    const systemMessages = [
      {
        role: "system",
        content: t.systemMessage,
      },
    ];

    const agoraConfig = {
      name: `ecommerce-agent-${Date.now()}`,
      properties: {
        channel: channel,
        token: process.env.AGORA_TEMP_TOKEN || null,
        agent_rtc_uid: "0", // Let Agora assign a random UID
        remote_rtc_uids: ["*"], // Subscribe to all users in channel
        enable_string_uid: false,
        idle_timeout: 30,
        llm: {
          url: "https://api.openai.com/v1/chat/completions",
          api_key: process.env.OPENAI_API_KEY || "your_openai_key",
          system_messages: systemMessages,
          greeting_message: t.greetingMessage,
          failure_message: t.failureMessage,
          max_history: 10,
          params: {
            model: "gpt-4o-mini",
            temperature: 0.8,
            max_tokens: 120,
          },
        },
        asr: {
          language: language,
        },
        tts: {
          vendor: "microsoft",
          params: {
            key: process.env.AZURE_TTS_KEY || "your_azure_key",
            region: process.env.AZURE_TTS_REGION || "eastus",
            speed: 1.2,
            voice_name:
              language === "es-MX"
                ? "es-MX-DaliaNeural"
                : language === "es-CO"
                ? "es-CO-SalomeNeural"
                : language === "es-AR"
                ? "es-AR-ElenaNeural"
                : language === "pt-BR"
                ? "pt-BR-AntonioNeural"
                : language === "zh-CN"
                ? "zh-CN-YunxiNeural"
                : language === "ja-JP"
                ? "ja-JP-KeitaNeural"
                : language === "fr-FR"
                ? "fr-FR-DeniseNeural"
                : language === "de-DE"
                ? "de-DE-KatjaNeural"
                : language === "es-ES"
                ? "es-ES-ElviraNeural"
                : language === "it-IT"
                ? "it-IT-ElsaNeural"
                : "en-US-AndrewMultilingualNeural",
          },
        },
      },
    };

    // Use the correct Agora Conversational AI API endpoint
    const agoraApiUrl = `https://api.agora.io/api/conversational-ai-agent/v2/projects/${process.env.AGORA_APP_ID}/join`;
    const credentials = Buffer.from(
      `${process.env.AGORA_CUSTOMER_ID}:${process.env.AGORA_CUSTOMER_SECRET}`
    ).toString("base64");

    console.log("===== AI AGENT JOINING AGORA CHANNEL =====");
    console.log("Making real API call to Agora:", agoraApiUrl);
    console.log(
      "Using credentials for customer:",
      process.env.AGORA_CUSTOMER_ID
    );
    console.log("Agent joining channel:", channel);
    console.log("Agent config:", JSON.stringify(agoraConfig, null, 2));

    const response = await fetch(agoraApiUrl, {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(agoraConfig),
    });

    console.log("Agora API response status:", response.status);
    console.log(
      "Agora API response headers:",
      Object.fromEntries(response.headers.entries())
    );

    const result = await response.json();
    console.log("Agora API response:", result);

    // Handle the actual API response
    if (!response.ok) {
      console.error("Agora API error details:", {
        status: response.status,
        statusText: response.statusText,
        response: result,
      });
      throw new Error(
        `Agora API error: ${response.status} ${
          response.statusText
        } - ${JSON.stringify(result)}`
      );
    }

    console.log("===== AI AGENT SUCCESSFULLY JOINED CHANNEL =====");
    console.log("Agora agent started successfully:", result);

    return NextResponse.json({
      success: true,
      agentId: result.agent_id || result.agentId,
      channel: channel,
      message: t.agentConnectedSuccess,
    });
  } catch (error) {
    console.error("Error starting Agora agent:", error);
    return NextResponse.json(
      {
        success: false,
        error: t.agentStartError,
      },
      { status: 500 }
    );
  }
}

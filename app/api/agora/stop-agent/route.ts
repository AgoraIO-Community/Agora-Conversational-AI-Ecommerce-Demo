import { type NextRequest, NextResponse } from "next/server";
import { translations } from "@/lib/translations";

export async function POST(request: NextRequest) {
  const { agentId, language = "en-US" } = await request.json();

  // Language-specific configurations
  const languageMap: Record<
    string,
    "en" | "es" | "pt" | "zh" | "ar" | "ja" | "fr" | "de" | "es_es" | "it"
  > = {
    "en-US": "en",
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
    if (!agentId) {
      return NextResponse.json(
        {
          success: false,
          error: t.agentIdRequired,
        },
        { status: 400 }
      );
    }

    const agoraApiUrl = `https://api.agora.io/api/conversational-ai-agent/v2/projects/${process.env.AGORA_APP_ID}/agents/${agentId}/leave`;
    const credentials = Buffer.from(
      `${process.env.AGORA_CUSTOMER_ID}:${process.env.AGORA_CUSTOMER_SECRET}`
    ).toString("base64");

    console.log("Making real API call to stop Agora agent:", agoraApiUrl);
    console.log("Stopping agent ID:", agentId);

    const response = await fetch(agoraApiUrl, {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
      },
    });

    console.log("Agora stop API response status:", response.status);
    console.log(
      "Agora stop API response headers:",
      Object.fromEntries(response.headers.entries())
    );

    // Handle the actual API response
    if (!response.ok) {
      let errorResult;
      try {
        errorResult = await response.json();
      } catch (e) {
        errorResult = { message: response.statusText };
      }
      console.log("Agora stop API error response:", errorResult);
      throw new Error(
        `Agora API error: ${response.status} ${
          response.statusText
        } - ${JSON.stringify(errorResult)}`
      );
    }

    // Success response - empty body according to docs
    // Don't try to parse JSON for successful responses
    console.log("Agora agent stopped successfully - empty response body");

    return NextResponse.json({
      success: true,
      message: t.agentStoppedSuccess,
    });
  } catch (error) {
    console.error("Error stopping Agora agent:", error);
    return NextResponse.json(
      {
        success: false,
        error: t.agentStopError,
      },
      { status: 500 }
    );
  }
}

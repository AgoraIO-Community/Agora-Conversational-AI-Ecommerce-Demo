import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { agentId } = await request.json();

    if (!agentId) {
      return NextResponse.json(
        {
          success: false,
          error: "Agent ID requerido",
        },
        { status: 400 }
      );
    }

    const agoraApiUrl = `https://api.agora.io/api/conversational-ai-agent/v2/projects/${process.env.AGORA_APP_ID}/agents/${agentId}/leave`;
    const credentials = Buffer.from(
      `${process.env.AGORA_CUSTOMER_ID}:${process.env.AGORA_CUSTOMER_SECRET}`
    ).toString("base64");

    console.log("[v0] Making real API call to stop Agora agent:", agoraApiUrl);
    console.log("[v0] Stopping agent ID:", agentId);

    const response = await fetch(agoraApiUrl, {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
      },
    });

    console.log("[v0] Agora stop API response status:", response.status);
    console.log(
      "[v0] Agora stop API response headers:",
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
      console.log("[v0] Agora stop API error response:", errorResult);
      throw new Error(
        `Agora API error: ${response.status} ${
          response.statusText
        } - ${JSON.stringify(errorResult)}`
      );
    }

    // Success response - empty body according to docs
    // Don't try to parse JSON for successful responses
    console.log("[v0] Agora agent stopped successfully - empty response body");

    return NextResponse.json({
      success: true,
      message: "Agente de IA desconectado exitosamente",
    });
  } catch (error) {
    console.error("[v0] Error stopping Agora agent:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error al detener el agente de IA",
      },
      { status: 500 }
    );
  }
}

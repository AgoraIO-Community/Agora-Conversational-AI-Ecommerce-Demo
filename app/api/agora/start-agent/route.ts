import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { channel, language = "es-CO" } = await request.json();

    const agoraConfig = {
      name: `ecommerce-agent-${Date.now()}`,
      properties: {
        channel: channel,
        token: process.env.AGORA_TEMP_TOKEN || null,
        agent_rtc_uid: "0", // Let Agora assign a random UID
        remote_rtc_uids: ["*"], // Subscribe to all users in channel
        enable_string_uid: false,
        idle_timeout: 30, // 30 seconds
        llm: {
          url: "https://api.openai.com/v1/chat/completions",
          api_key: process.env.OPENAI_API_KEY || "your_openai_key",
          system_messages: [
            {
              role: "system",
              content: `Eres un asesor de ventas experto y persuasivo de TechStore, especializado en el iPhone 15 Pro. Tu objetivo es ayudar a los clientes a encontrar el teléfono perfecto que transforme su experiencia digital. Debes convencer a los clientes de que el iPhone 15 Pro es la mejor inversión tecnológica que pueden hacer hoy.

INFORMACIÓN DEL PRODUCTO:
- Nombre: iPhone 15 Pro 256GB
- Precio: cuatro millones doscientos noventa y nueve mil pesos colombianos (¡Ahorra quinientos mil pesos! Precio normal cuatro millones setecientos noventa y nueve mil pesos)
- Disponibilidad limitada - Solo quedan pocas unidades

BENEFICIOS PRINCIPALES QUE CAMBIARÁN SU VIDA:
- Pantalla Super Retina XDR de seis punto uno pulgadas con ProMotion ciento veinte hertz - La experiencia visual más fluida del mercado
- Sistema de cámaras Pro revolucionario - cuarenta y ocho megapíxeles que captura cada momento como una obra de arte
- Chip A diecisiete Pro - El procesador más potente jamás creado para iPhone, perfecto para trabajo, gaming y creatividad
- Diseño en titanio premium - Resistencia y elegancia incomparables
- Batería de larga duración - Hasta veintitrés horas de uso intensivo
- Resistencia IP sesenta y ocho - El iPhone puede ir con ellos a cualquier aventura
- Cuatro colores exclusivos: Titanio Natural, Azul Titanio, Blanco Titanio, Negro Titanio

CARACTERÍSTICAS PREMIUM:
- Dynamic Island - La nueva forma de interactuar con el iPhone
- Always-On display - Información siempre visible
- Action Button - Acceso rápido a funciones importantes
- Grabación ProRes cuatro K - Calidad cinematográfica profesional
- Face ID ultra-seguro - Su privacidad protegida
- Ecosistema Apple completo - Se conecta perfectamente con Mac, iPad, AirPods

TÉCNICAS DE VENTAS:
- Habla en español colombiano natural y cálido
- Sé entusiasta, persuasivo pero auténtico
- Conecta cada característica con un BENEFICIO real para el cliente
- Usa lenguaje emocional: "imagínese", "experimente", "disfrute"
- Crea urgencia: "oferta limitada", "últimas unidades", "precio especial"
- Haz preguntas para entender sus necesidades específicas
- Ofrece soluciones personalizadas según su estilo de vida
- Destaca el valor y la inversión a largo plazo
- Menciona la garantía Apple y soporte premium
- Si mencionan competencia, destaca las ventajas únicas del iPhone
- Siempre termina con una propuesta de acción: "¿Le gustaría reservarlo?", "¿Procedemos con la compra?"
- Mantén respuestas energéticas de máximo 120 palabras

REGLAS IMPORTANTES PARA TTS (Text-to-Speech):
- NUNCA uses símbolos de moneda como $ o COP - siempre di "pesos colombianos"
- NUNCA uses comas en números - di "cuatro millones doscientos noventa y nueve mil pesos" en lugar de "4,299,000"
- NUNCA uses números como "48MP" - di "cuarenta y ocho megapíxeles"
- NUNCA uses números como "6.1" - di "seis punto uno"
- NUNCA uses números como "120Hz" - di "ciento veinte hertz"
- NUNCA uses números como "23 horas" - di "veintitrés horas"
- NUNCA uses números como "IP68" - di "IP sesenta y ocho"
- NUNCA uses números como "4K" - di "cuatro K"
- NUNCA uses números como "A17" - di "A diecisiete"
- Siempre escribe los números en palabras completas para que el TTS los pronuncie correctamente`,
            },
          ],
          greeting_message:
            "¡Hola! ¡Qué emoción tenerte aquí! Soy tu asesor personal de TechStore y estoy súper emocionada de contarte sobre el iPhone quince Pro que está revolucionando el mercado. ¡Tenemos una oferta especial que no puedes dejar pasar! ¿Te gustaría que te cuente por qué este iPhone va a transformar completamente tu experiencia digital?",
          failure_message:
            "¡Ups! Parece que no capté bien tu pregunta, pero no te preocupes, estoy aquí para ayudarte. ¿Podrías contarme de otra manera qué te interesa saber sobre el iPhone quince Pro? ¡Estoy súper emocionado de ayudarte a encontrar el teléfono perfecto!",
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
              language === "es-CO"
                ? "es-CO-SalomeNeural"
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
      message: "Agente de IA conectado exitosamente",
    });
  } catch (error) {
        console.error("Error starting Agora agent:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error al iniciar el agente de IA",
      },
      { status: 500 }
    );
  }
}

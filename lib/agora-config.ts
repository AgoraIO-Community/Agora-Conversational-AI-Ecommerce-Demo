export const AGORA_CONFIG = {
  APP_ID: process.env.NEXT_PUBLIC_AGORA_APP_ID || "",
  API_BASE_URL: "https://api.agora.io/api/conversational-ai-agent/v2",
  DEFAULT_LANGUAGE: "es-CO",
  DEFAULT_VOICE: "es-CO-SalomeNeural",
  IDLE_TIMEOUT: 300, // 5 minutes
}

export interface AgoraAgentConfig {
  name: string
  properties: {
    channel: string
    token: string
    agent_rtc_uid: string
    remote_rtc_uids: string[]
    enable_string_uid: boolean
    idle_timeout: number
    llm: {
      url: string
      api_key: string
      system_messages: Array<{
        role: string
        content: string
      }>
      greeting_message: string
      failure_message: string
      max_history: number
      params: {
        model: string
        temperature: number
        max_tokens: number
      }
    }
    asr: {
      language: string
    }
    tts: {
      vendor: string
      params: {
        key: string
        region: string
        voice_name: string
      }
    }
  }
}

export interface AgoraAgentResponse {
  success: boolean
  agent_id?: string
  channel?: string
  status?: string
  error?: string
}

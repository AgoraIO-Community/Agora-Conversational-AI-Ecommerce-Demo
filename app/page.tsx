"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  ShoppingCart,
  MessageCircle,
  X,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
} from "lucide-react";
import { useAgoraVoice } from "@/hooks/use-agora-voice";

export default function ProductPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [agentId, setAgentId] = useState<string | null>(null);
  const [channel, setChannel] = useState<string>("");
  const [connectionStatus, setConnectionStatus] =
    useState<string>("Desconectado");

  const {
    isConnected: isAgoraConnected,
    isConnecting: isAgoraConnecting,
    isMuted,
    connect: connectToAgora,
    disconnect: disconnectFromAgora,
    toggleMute,
  } = useAgoraVoice({
    appId: process.env.NEXT_PUBLIC_AGORA_APP_ID || "",
    channel: channel,
    token: undefined, // Using temp token from environment
  });

  const startAgoraAgent = async () => {
    const newChannel = `product-demo-${Date.now()}`;
    setChannel(newChannel);
    setConnectionStatus("Conectando usuario al canal de voz...");

    try {
      // STEP 1: User joins Agora channel FIRST
      console.log("[v0] User joining channel first:", newChannel);

      // Pass the channel directly to avoid state timing issues
      await connectToAgora(newChannel);

      setConnectionStatus("Usuario conectado. Iniciando agente IA...");

      // STEP 2: Then start AI agent to join the same channel
      const response = await fetch("/api/agora/start-agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          channel: newChannel,
          language: "es-CO",
        }),
      });

      const data = await response.json();
      console.log("[v0] Agent start response:", data);

      if (data.success) {
        setAgentId(data.agentId);
        setConnectionStatus("¡Conectado! Habla ahora con el agente IA");
        console.log("[v0] Agent ID:", data.agentId);
        console.log(
          "[v0] Both user and agent should now be in channel:",
          newChannel
        );
      } else {
        throw new Error(data.error || "Error al iniciar agente");
      }
    } catch (error) {
      console.error("[v0] Error starting Agora session:", error);
      setConnectionStatus("Error de conexión");
      // Clean up user connection if agent fails
      await disconnectFromAgora();
    }
  };

  const stopAgoraAgent = async () => {
    if (!agentId) return;

    setConnectionStatus("Desconectando...");

    try {
      await disconnectFromAgora();

      await fetch("/api/agora/stop-agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ agentId }),
      });

      setAgentId(null);
      setChannel("");
      setConnectionStatus("Desconectado");
      setIsChatOpen(false);
    } catch (error) {
      console.error("[v0] Error stopping Agora agent:", error);
      setConnectionStatus("Error al desconectar");
    }
  };

  useEffect(() => {
    return () => {
      if (agentId) {
        stopAgoraAgent();
      }
    };
  }, [agentId]);

  useEffect(() => {
    if (isAgoraConnected && agentId) {
      setConnectionStatus("¡Conectado! Habla ahora con el agente IA");
    } else if (isAgoraConnecting) {
      setConnectionStatus("Conectando al canal de voz...");
    }
  }, [isAgoraConnected, isAgoraConnecting, agentId]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-foreground">TechStore</h1>
              <nav className="hidden md:flex space-x-6">
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Productos
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Ofertas
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Soporte
                </a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Carrito (0)
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Product Section */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
              <img
                src="/iphone-15-pro-titanium-design-front-view.jpg"
                alt="iPhone 15 Pro"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-muted rounded-md overflow-hidden"
                >
                  <img
                    src={`/iphone-15-pro-angle-.jpg?key=wrieq&height=150&width=150&query=iPhone 15 Pro angle ${i} titanium`}
                    alt={`Vista ${i}`}
                    className="w-full h-full object-cover cursor-pointer hover:opacity-80 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-2">
                Nuevo Lanzamiento
              </Badge>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                iPhone 15 Pro 256GB
              </h1>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-muted-foreground">
                  (4.9) • 12,847 reseñas
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-bold text-foreground">
                  $4,299,000
                </span>
                <span className="text-lg text-muted-foreground line-through">
                  $4,799,000
                </span>
                <Badge variant="destructive">10% OFF</Badge>
              </div>
              <p className="text-muted-foreground">
                Experimenta la innovación más avanzada de Apple con el iPhone 15
                Pro. Diseño en titanio, chip A17 Pro revolucionario, y el
                sistema de cámaras Pro más avanzado hasta ahora.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">
                Características principales:
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Pantalla Super Retina XDR de 6.1" con ProMotion 120Hz
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Sistema de cámaras Pro: 48MP Principal + 12MP Ultra Gran
                  Angular + 12MP Teleobjetivo
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Chip A17 Pro con GPU de 6 núcleos
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  256GB de almacenamiento + 8GB RAM
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Diseño en titanio con Ceramic Shield
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  USB-C con soporte para USB 3 y Thunderbolt
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <div className="flex space-x-4">
                <Button size="lg" className="flex-1">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Agregar al Carrito
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setIsChatOpen(true)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 hover:from-blue-700 hover:to-purple-700"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Hablar con IA
                </Button>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Envío gratis • Garantía Apple de 1 año • Devolución en 14 días
              </p>
            </div>
          </div>
        </div>

        {/* Additional Product Info */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <Card className="shadow-sm">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3 text-foreground">
                Especificaciones Técnicas
              </h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Sistema Operativo:</span>
                  <span>iOS 17</span>
                </div>
                <div className="flex justify-between">
                  <span>Conectividad:</span>
                  <span>5G, WiFi 6E, Bluetooth 5.3</span>
                </div>
                <div className="flex justify-between">
                  <span>Resistencia:</span>
                  <span>IP68</span>
                </div>
                <div className="flex justify-between">
                  <span>Colores:</span>
                  <span>Titanio Natural, Azul, Blanco, Negro</span>
                </div>
                <div className="flex justify-between">
                  <span>Peso:</span>
                  <span>187g</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3 text-foreground">
                ¿Por qué elegir iPhone 15 Pro?
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Rendimiento excepcional con chip A17 Pro</li>
                <li>• Fotografía profesional con zoom óptico 3x</li>
                <li>• Diseño premium en titanio ultraliviano</li>
                <li>• Actualizaciones iOS garantizadas por años</li>
                <li>• Ecosistema Apple completo</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3 text-foreground">
                Soporte y Garantía
              </h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• Soporte técnico Apple 24/7</p>
                <p>• AppleCare+ disponible</p>
                <p>• Servicio autorizado en Colombia</p>
                <p>• Chat con expertos certificados</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* AI Chat Widget - Floating */}
      {isChatOpen && (
        <div className="fixed bottom-4 right-4 z-50 w-80 max-w-[calc(100vw-2rem)] animate-in slide-in-from-bottom-4 fade-in duration-300">
          <Card className="h-auto flex flex-col shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <MessageCircle className="h-3.5 w-3.5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    Asistente IA
                  </h3>
                  <p className="text-xs text-gray-500">Conversación por voz</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 hover:bg-gray-100"
                onClick={() => {
                  setIsChatOpen(false);
                  if (isAgoraConnected) {
                    stopAgoraAgent();
                  }
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              {/* Status Indicator */}
              <div className="flex items-center justify-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isAgoraConnected
                      ? "bg-green-100 text-green-600 scale-105"
                      : isAgoraConnecting || agentId
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {isAgoraConnecting || (agentId && !isAgoraConnected) ? (
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-current border-t-transparent"></div>
                  ) : isAgoraConnected ? (
                    isMuted ? (
                      <MicOff className="h-6 w-6" />
                    ) : (
                      <Mic className="h-6 w-6" />
                    )
                  ) : (
                    <MicOff className="h-6 w-6" />
                  )}
                </div>
              </div>

              {/* Status Text */}
              <div className="text-center">
                <p className="text-sm font-medium text-gray-900 mb-1">
                  {connectionStatus}
                </p>
                {isAgoraConnected && (
                  <p className="text-xs text-gray-500">
                    Habla naturalmente sobre el producto
                  </p>
                )}
              </div>

              {/* Controls */}
              <div className="flex flex-col space-y-2">
                {!isAgoraConnected && !agentId ? (
                  <Button
                    onClick={startAgoraAgent}
                    disabled={isAgoraConnecting}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white border-0 h-10"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    {isAgoraConnecting ? "Conectando..." : "Iniciar Llamada"}
                  </Button>
                ) : (
                  <div className="flex space-x-2">
                    <Button
                      onClick={toggleMute}
                      variant="outline"
                      className="flex-1 h-10 border-gray-300 hover:bg-gray-50"
                      disabled={!isAgoraConnected}
                    >
                      {isMuted ? (
                        <MicOff className="h-4 w-4 mr-1" />
                      ) : (
                        <Mic className="h-4 w-4 mr-1" />
                      )}
                      {isMuted ? "Activar" : "Silenciar"}
                    </Button>
                    <Button
                      onClick={stopAgoraAgent}
                      variant="destructive"
                      className="flex-1 h-10 bg-red-500 hover:bg-red-600"
                    >
                      <PhoneOff className="h-4 w-4 mr-1" />
                      Finalizar
                    </Button>
                  </div>
                )}
              </div>

              {/* Quick Info */}
              {!isAgoraConnected && !agentId && (
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-2">
                    Obtén información instantánea sobre precios, características
                    y disponibilidad
                  </p>
                  <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
                    <div className="flex items-center space-x-1">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>Tiempo real</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      <span>IA especializada</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

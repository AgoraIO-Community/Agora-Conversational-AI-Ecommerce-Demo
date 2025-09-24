"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Star,
  ShoppingCart,
  MessageCircle,
  X,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Globe,
  Minimize2,
  Maximize2,
} from "lucide-react";
import { useAgoraVoice } from "@/hooks/use-agora-voice";
import { useTranslations } from "@/hooks/use-translations";
import { countries, getCountryByLanguage } from "@/lib/countries";

export default function ProductPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [agentId, setAgentId] = useState<string | null>(null);
  const [channel, setChannel] = useState<string>("");
  const [connectionStatus, setConnectionStatus] = useState<string>("");
  // Use the translation hook
  const { t, language, changeLanguage } = useTranslations("en");

  // Get current country
  const currentCountry = getCountryByLanguage(language);

  // Initialize connection status with translated text
  useEffect(() => {
    setConnectionStatus(t.disconnected);
  }, [t.disconnected]);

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
    setConnectionStatus(t.connectingUser);

    try {
      // STEP 1: User joins Agora channel FIRST
      console.log("User joining channel first:", newChannel);

      // Pass the channel directly to avoid state timing issues
      await connectToAgora(newChannel);

      setConnectionStatus(t.userConnected);

      // STEP 2: Then start AI agent to join the same channel
      const response = await fetch("/api/agora/start-agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          channel: newChannel,
          language: currentCountry?.apiLanguage || "en-US",
        }),
      });

      const data = await response.json();
      console.log("Agent start response:", data);

      if (data.success) {
        setAgentId(data.agentId);
        setConnectionStatus(t.connected);
        console.log("Agent ID:", data.agentId);
        console.log(
          "Both user and agent should now be in channel:",
          newChannel
        );
      } else {
        throw new Error(data.error || "Error starting agent");
      }
    } catch (error) {
      console.error("Error starting Agora session:", error);
      setConnectionStatus(t.error);
      // Clean up user connection if agent fails
      await disconnectFromAgora();
    }
  };

  const stopAgoraAgent = async () => {
    if (!agentId) return;

    setConnectionStatus(t.disconnecting);

    try {
      await disconnectFromAgora();

      await fetch("/api/agora/stop-agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          agentId,
          language: currentCountry?.apiLanguage || "en-US",
        }),
      });

      setAgentId(null);
      setChannel("");
      setConnectionStatus(t.disconnected);
      setIsChatOpen(false);
    } catch (error) {
      console.error("Error stopping Agora agent:", error);
      setConnectionStatus(t.error);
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
      setConnectionStatus(t.connected);
    } else if (isAgoraConnecting) {
      setConnectionStatus(t.connectingUser);
    }
  }, [
    isAgoraConnected,
    isAgoraConnecting,
    agentId,
    t.connected,
    t.connectingUser,
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-slate-50/90 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t.techStore}
              </h1>
              <nav className="hidden md:flex space-x-6">
                <a
                  href="#"
                  className="text-slate-600 hover:text-blue-600 transition-colors font-medium"
                >
                  {t.products}
                </a>
                <a
                  href="#"
                  className="text-slate-600 hover:text-blue-600 transition-colors font-medium"
                >
                  {t.offers}
                </a>
                <a
                  href="#"
                  className="text-slate-600 hover:text-blue-600 transition-colors font-medium"
                >
                  {t.support}
                </a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              {/* Country Selector */}
              <Select
                value={language}
                onValueChange={(
                  value:
                    | "en"
                    | "es"
                    | "pt"
                    | "zh"
                    | "ar"
                    | "ja"
                    | "fr"
                    | "de"
                    | "es_es"
                    | "it"
                ) => {
                  changeLanguage(value);
                }}
              >
                <SelectTrigger className="w-[200px] bg-slate-100/80 backdrop-blur-sm border-slate-300 hover:border-slate-400 transition-colors">
                  {currentCountry && (
                    <>
                      <span className="mr-2 text-lg">
                        {currentCountry.flag}
                      </span>
                      <span className="font-medium">{currentCountry.name}</span>
                    </>
                  )}
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.code} value={country.language}>
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{country.flag}</span>
                        <span>{country.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                className="bg-slate-100/80 backdrop-blur-sm border-slate-300 hover:border-slate-400 hover:bg-slate-200/80 transition-colors"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                {t.cart}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Product Section */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-gradient-to-br from-slate-200 to-slate-300 rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/cosmic-orange-6.jpeg"
                alt="iPhone 17 Pro"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-slate-200 rounded-xl overflow-hidden shadow-md cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <img
                    src={`/cosmic-orange-${i}.jpeg`}
                    alt={`Vista ${i}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <Badge
                variant="secondary"
                className="mb-4 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200 px-4 py-2"
              >
                {t.newRelease}
              </Badge>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-4">
                iPhone 17 Pro 256GB
              </h1>
              <div className="flex items-center space-x-3 mb-6">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400 drop-shadow-sm"
                    />
                  ))}
                </div>
                <span className="text-slate-600 font-medium">{t.reviews}</span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-baseline space-x-4">
                <span className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  {t.price}
                </span>
                <span className="text-xl text-slate-400 line-through">
                  {t.originalPrice}
                </span>
                <Badge
                  variant="destructive"
                  className="bg-red-500 hover:bg-red-600 px-3 py-1 text-sm font-semibold"
                >
                  {t.discount}
                </Badge>
              </div>
              <p className="text-slate-600 text-lg leading-relaxed">
                {t.description}
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-800">
                {t.mainFeatures}
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-4 mt-1 flex-shrink-0"></div>
                  <span>{t.screen}</span>
                </li>
                <li className="flex items-start">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-4 mt-1 flex-shrink-0"></div>
                  <span>{t.camera}</span>
                </li>
                <li className="flex items-start">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-4 mt-1 flex-shrink-0"></div>
                  <span>{t.chip}</span>
                </li>
                <li className="flex items-start">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-4 mt-1 flex-shrink-0"></div>
                  <span>{t.storage}</span>
                </li>
                <li className="flex items-start">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-4 mt-1 flex-shrink-0"></div>
                  <span>{t.design}</span>
                </li>
                <li className="flex items-start">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-4 mt-1 flex-shrink-0"></div>
                  <span>{t.usb}</span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="space-y-6">
              <div className="flex space-x-4">
                <Button
                  size="lg"
                  className="flex-1 bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-900 hover:to-black text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {t.addToCart}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setIsChatOpen(true)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  {t.talkToAI}
                </Button>
              </div>
              <div className="bg-slate-100 border border-slate-200 rounded-lg p-3">
                <p className="text-xs text-slate-600 text-center">
                  {t.freeShipping}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Product Info */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <Card className="shadow-md hover:shadow-lg transition-all duration-300 bg-slate-100/90 backdrop-blur-sm border border-slate-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-6 text-slate-800">
                {t.technicalSpecs}
              </h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">
                    {t.operatingSystem}
                  </span>
                  <span className="text-slate-800 font-semibold">
                    {t.operatingSystemValue}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">
                    {t.connectivity}
                  </span>
                  <span className="text-slate-800 font-semibold">
                    {t.connectivityValue}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">
                    {t.resistance}
                  </span>
                  <span className="text-slate-800 font-semibold">
                    {t.resistanceValue}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">{t.colors}</span>
                  <span className="text-slate-800 font-semibold">
                    {t.colorsValue}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-600 font-medium">{t.weight}</span>
                  <span className="text-slate-800 font-semibold">
                    {t.weightValue}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-all duration-300 bg-slate-100/90 backdrop-blur-sm border border-slate-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-6 text-slate-800">
                {t.whyChoose}
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">{t.performance}</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">{t.photography}</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">{t.premiumDesign}</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">{t.iosUpdates}</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">{t.appleEcosystem}</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-all duration-300 bg-slate-100/90 backdrop-blur-sm border border-slate-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-6 text-slate-800">
                {t.supportWarranty}
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">{t.appleSupport}</span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">{t.appleCare}</span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">{t.authorizedService}</span>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">{t.certifiedExperts}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* AI Chat Widget - Floating */}
      {isChatOpen && (
        <div className="fixed bottom-4 right-4 z-50 w-72 max-w-[calc(100vw-2rem)] h-auto animate-in slide-in-from-bottom-4 fade-in duration-300">
          <div className="h-full flex flex-col shadow-lg border border-slate-200 bg-slate-50/95 backdrop-blur-md rounded-xl overflow-hidden">
            {/* Header */}
            <div
              className={`flex items-start justify-between px-3 py-2 border-b border-slate-200 transition-colors duration-300 ${
                isAgoraConnected
                  ? "bg-green-50/90 border-green-200"
                  : "bg-slate-100/80"
              }`}
            >
              <div className="flex items-start space-x-2">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center mt-0.5 transition-all duration-300 ${
                    isAgoraConnected
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 animate-pulse"
                      : "bg-gradient-to-r from-blue-500 to-purple-600"
                  }`}
                >
                  <MessageCircle className="h-3 w-3 text-white" />
                </div>
                <div className="leading-tight">
                  <h3 className="text-xs font-semibold text-slate-800 leading-none">
                    {t.voiceAI}
                    {isAgoraConnected && (
                      <span className="ml-1 text-green-600">●</span>
                    )}
                  </h3>
                  <p className="text-xs text-slate-500 leading-none">
                    {isAgoraConnected
                      ? "Active conversation"
                      : t.voiceConversation}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 w-7 p-0 hover:bg-slate-200 rounded-full transition-colors"
                  onClick={() => setIsMinimized(!isMinimized)}
                >
                  {isMinimized ? (
                    <Maximize2 className="h-3 w-3" />
                  ) : (
                    <Minimize2 className="h-3 w-3" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 w-7 p-0 hover:bg-slate-200 rounded-full transition-colors"
                  onClick={() => {
                    setIsChatOpen(false);
                    setIsMinimized(false);
                    if (isAgoraConnected) {
                      stopAgoraAgent();
                    }
                  }}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </div>

            {/* Content */}
            {!isMinimized && (
              <div className="px-4 py-2 space-y-3">
                {/* Status Indicator */}
                <div className="flex items-center justify-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
                      isAgoraConnected
                        ? "bg-gradient-to-r from-green-100 to-emerald-100 text-green-600 scale-105"
                        : isAgoraConnecting || agentId
                        ? "bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-600"
                        : "bg-gradient-to-r from-slate-100 to-gray-100 text-slate-400"
                    }`}
                  >
                    {isAgoraConnecting || (agentId && !isAgoraConnected) ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-current border-t-transparent"></div>
                    ) : isAgoraConnected ? (
                      isMuted ? (
                        <MicOff className="h-5 w-5" />
                      ) : (
                        <Mic className="h-5 w-5" />
                      )
                    ) : (
                      <MicOff className="h-5 w-5" />
                    )}
                  </div>
                </div>

                {/* Status Text */}
                <div className="text-center">
                  <p className="text-sm font-medium text-slate-800 mb-1">
                    {connectionStatus}
                  </p>
                  {isAgoraConnected && (
                    <p className="text-xs text-slate-600 bg-slate-100 rounded px-2 py-1">
                      {t.speakNaturally}
                    </p>
                  )}
                </div>

                {/* Controls */}
                <div className="flex flex-col space-y-2">
                  {!isAgoraConnected && !agentId ? (
                    <Button
                      onClick={startAgoraAgent}
                      disabled={isAgoraConnecting}
                      className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white border-0 h-8 text-sm"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      {isAgoraConnecting ? t.connecting : t.startCall}
                    </Button>
                  ) : (
                    <div className="flex space-x-2">
                      <Button
                        onClick={toggleMute}
                        variant="outline"
                        className="flex-1 h-8 border-slate-300 hover:bg-slate-100 text-xs"
                        disabled={!isAgoraConnected}
                      >
                        {isMuted ? (
                          <MicOff className="h-3 w-3 mr-1" />
                        ) : (
                          <Mic className="h-3 w-3 mr-1" />
                        )}
                        {isMuted ? t.activate : t.mute}
                      </Button>
                      <Button
                        onClick={stopAgoraAgent}
                        variant="destructive"
                        className="flex-1 h-8 bg-red-500 hover:bg-red-600 text-xs"
                      >
                        <PhoneOff className="h-3 w-3 mr-1" />
                        {t.end}
                      </Button>
                    </div>
                  )}
                </div>

                {/* Quick Info */}
                {!isAgoraConnected && !agentId && (
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-2">
                      {t.instantInfo}
                    </p>
                    <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
                      <div className="flex items-center space-x-1">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        <span>{t.realTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                        <span>{t.aiSpecialized}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

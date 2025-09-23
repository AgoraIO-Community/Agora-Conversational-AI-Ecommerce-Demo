"use client";

import { useState, useEffect, useRef } from "react";

// Types for Agora (we'll import dynamically)
type IAgoraRTCClient = any;
type IAgoraRTCRemoteUser = any;
type IMicrophoneAudioTrack = any;

interface UseAgoraVoiceProps {
  appId: string;
  channel: string;
  token?: string;
}

export function useAgoraVoice({ appId, channel, token }: UseAgoraVoiceProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [remoteUsers, setRemoteUsers] = useState<IAgoraRTCRemoteUser[]>([]);
  const [agoraSDK, setAgoraSDK] = useState<any>(null);

  const clientRef = useRef<IAgoraRTCClient | null>(null);
  const localAudioTrackRef = useRef<IMicrophoneAudioTrack | null>(null);

  // Load Agora SDK dynamically on client side
  useEffect(() => {
    const loadAgoraSDK = async () => {
          console.log("===== LOADING AGORA SDK =====");
          console.log("window available:", typeof window !== "undefined");
          console.log("agoraSDK already loaded:", !!agoraSDK);

      if (typeof window !== "undefined" && !agoraSDK) {
        try {
          console.log("Importing Agora SDK...");
          const AgoraRTC = (await import("agora-rtc-sdk-ng")).default;
          console.log("✅ Agora SDK loaded successfully:", !!AgoraRTC);
          setAgoraSDK(AgoraRTC);
        } catch (error) {
          console.error("❌ Error loading Agora SDK:", error);
        }
      }
    };
    loadAgoraSDK();
  }, [agoraSDK]);

  useEffect(() => {
        console.log("===== AGORA CLIENT SETUP =====");
        console.log("clientRef.current:", !!clientRef.current);
        console.log("appId:", appId);
        console.log("agoraSDK:", !!agoraSDK);

    if (!clientRef.current && appId && agoraSDK) {
      console.log("Creating Agora client...");
      clientRef.current = agoraSDK.createClient({ mode: "rtc", codec: "vp8" });
      console.log("✅ Agora client created:", !!clientRef.current);

      // Set up event listeners
      clientRef.current.on("user-joined", (user) => {
        console.log("User joined channel:", user.uid);
      });

      clientRef.current.on("user-published", async (user, mediaType) => {
        console.log("User published media:", user.uid, mediaType);
        await clientRef.current?.subscribe(user, mediaType);

        if (mediaType === "audio") {
          console.log("Playing audio from user:", user.uid);
          user.audioTrack?.play();
        }

        setRemoteUsers((prev) => [
          ...prev.filter((u) => u.uid !== user.uid),
          user,
        ]);
      });

      clientRef.current.on("user-unpublished", (user) => {
        console.log("User unpublished:", user.uid);
        setRemoteUsers((prev) => prev.filter((u) => u.uid !== user.uid));
      });

      clientRef.current.on("user-left", (user) => {
        console.log("User left channel:", user.uid);
        setRemoteUsers((prev) => prev.filter((u) => u.uid !== user.uid));
      });
    }

    return () => {
      disconnect();
    };
  }, [appId, agoraSDK]);

  const connect = async (channelToUse?: string) => {
    const targetChannel = channelToUse || channel;
        console.log("===== USER CONNECT ATTEMPT =====");
        console.log("clientRef.current:", !!clientRef.current);
        console.log("appId:", appId);
        console.log("channel (from state):", channel);
        console.log("targetChannel (to use):", targetChannel);
        console.log("agoraSDK:", !!agoraSDK);

    if (!clientRef.current || !appId || !targetChannel || !agoraSDK) {
      console.log("❌ USER CONNECT FAILED - Missing requirements:", {
        clientRef: !!clientRef.current,
        appId: !!appId,
        channel: !!targetChannel,
        agoraSDK: !!agoraSDK,
      });
      return;
    }

    setIsConnecting(true);

        try {
          console.log("===== USER JOINING AGORA CHANNEL =====");
          console.log("User attempting to join channel:", targetChannel);
          console.log("Using App ID:", appId);
          console.log("Using token:", token ? "YES" : "NO");

          // Join the channel
          await clientRef.current.join(appId, targetChannel, token || null, null);
          console.log(
            "User successfully joined Agora channel:",
            targetChannel
          );

          // Create and publish local audio track
          localAudioTrackRef.current = await agoraSDK.createMicrophoneAudioTrack();
          await clientRef.current.publish([localAudioTrackRef.current]);
          console.log("User audio track published to channel:", targetChannel);

          setIsConnected(true);
          console.log("===== USER FULLY CONNECTED TO AGORA =====");
        } catch (error) {
          console.error("Error connecting to Agora:", error);
          throw error;
        } finally {
      setIsConnecting(false);
    }
  };

  const disconnect = async () => {
    if (!clientRef.current) return;

    try {
      // Stop local tracks
      if (localAudioTrackRef.current) {
        localAudioTrackRef.current.stop();
        localAudioTrackRef.current.close();
        localAudioTrackRef.current = null;
      }

      // Leave the channel
      await clientRef.current.leave();
          setIsConnected(false);
          setRemoteUsers([]);
          console.log("Disconnected from Agora voice channel");
        } catch (error) {
          console.error("Error disconnecting from Agora:", error);
        }
  };

  const toggleMute = async () => {
    if (!localAudioTrackRef.current) return;

        try {
          await localAudioTrackRef.current.setEnabled(!isMuted);
          setIsMuted(!isMuted);
          console.log("Audio muted:", !isMuted);
        } catch (error) {
          console.error("Error toggling mute:", error);
        }
  };

  return {
    isConnected,
    isConnecting,
    isMuted,
    remoteUsers,
    connect,
    disconnect,
    toggleMute,
  };
}

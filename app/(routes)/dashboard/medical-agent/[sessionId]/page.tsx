"use client";

import Vapi from "@vapi-ai/web";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState, useCallback } from "react";
import { doctorAgent } from "../../_components/DoctorAgentCard"; 
import { Circle, Loader, PhoneCall, PhoneOff, AlertTriangle } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

// --- Type Definitions ---
export type SessionDetail = {
  id: number;
  notes: string;
  sessionId: string;
  report: JSON;
  selectedDoctor: doctorAgent;
  createdOn: string;
};

type Message = {
  role: string;
  text: string;
};

// --- Utility: Time Formatting ---
const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

// --- Component ---
function MedicalVoiceAgent() {
  const { sessionId } = useParams();
  const router = useRouter();

  const [sessionDetail, setSessionDetail] = useState<SessionDetail | null>(null);
  const [callStarted, setCallStarted] = useState(false);
  const [vapiInstance, setVapiInstance] = useState<Vapi | null>(null);
  const [currentRole, setCurrentRole] = useState<string | null>(null);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [callDuration, setCallDuration] = useState(0);
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);

  // Loading & Error states
  const [isFetchingSession, setIsFetchingSession] = useState(true);
  const [isConnectingCall, setIsConnectingCall] = useState(false);
  const [isProcessingReport, setIsProcessingReport] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // --- Fetch Session Details ---
  const GetSessionDetails = useCallback(async () => {
    if (!sessionId) return;
    setIsFetchingSession(true);
    setError(null);
    try {
      const result = await axios.get(`/api/session-chart?sessionId=${sessionId}`);
      setSessionDetail(result.data);
    } catch (err) {
      console.error("Failed to fetch session details:", err);
      setError("Failed to load session details. Please refresh.");
      setSessionDetail(null);
    } finally {
      setIsFetchingSession(false);
    }
  }, [sessionId]);

  useEffect(() => {
    GetSessionDetails();
  }, [GetSessionDetails]);

  // --- Start Call ---
  const StartCall = async () => {
    if (isFetchingSession || isConnectingCall || isProcessingReport) return;
    setIsConnectingCall(true);

    const apiKey = process.env.NEXT_PUBLIC_VAPI_API_KEY;
    if (!apiKey || !sessionDetail?.selectedDoctor) {
      alert("Missing API key or doctor details.");
      setIsConnectingCall(false);
      return;
    }

    try {
      const vapi = new Vapi(apiKey);
      setVapiInstance(vapi);

      const VapiAgentConfig = {
        name: "AI Medical Doctor",
        firstMessage: "Hello, please tell me your full name and age.",
        transcriber: { provider: "assembly-ai", language: "en" },
        voice: { provider: "azure", voiceId: sessionDetail.selectedDoctor.voiceId },
        model: {
          provider: "openai",
          model: "gpt-3.5-turbo",
          messages: [{ role: "system", content: sessionDetail.selectedDoctor.agentPrompt }],
          tools: [],
        },
      };

      // @ts-ignore
      vapi.start(VapiAgentConfig);

      vapi.on("call-start", () => {
        setCallStarted(true);
        setIsConnectingCall(false);

        const id = setInterval(() => setCallDuration(prev => prev + 1), 1000);
        setTimerId(id);
      });

      vapi.on("call-end", () => {
        if (timerId) clearInterval(timerId);
        setCallStarted(false);
        setCurrentRole(null);
        setLiveTranscript("");
        setCallDuration(0);
      });

      vapi.on("speech-start", () => setCurrentRole("assistant"));
      vapi.on("speech-end", () => setCurrentRole("user"));

      vapi.on("message", (msg: any) => {
        if (msg.type === "transcript") {
          const { role, transcriptType, transcript } = msg;
          if (transcriptType === "partial") {
            setLiveTranscript(transcript);
            setCurrentRole(role);
          } else if (transcriptType === "final") {
            setMessages(prev => [...prev, { role, text: transcript }]);
            setLiveTranscript("");
            setCurrentRole(null);
          }
        }
      });

      vapi.on("error", (err: any) => {
        console.error("VAPI error:", err);
        alert(`VAPI Error: ${err.message || "Connection failed."}`);
        vapi.stop();
        setIsConnectingCall(false);
      });

    } catch (err) {
      console.error("Call failed:", err);
      setIsConnectingCall(false);
    }
  };

  // --- Generate Report ---
  const GenerateReport = async (): Promise<boolean> => {
    if (!messages.length) return true;

    try {
      const result = await axios.post("/api/medical-report", {
        messages,
        sessionDetail,
        sessionId,
      });
      console.log("Report:", result.data);
      return true;
    } catch (err: any) {
      console.error("Report failed:", err);
      toast.error(`Report failed. Status: ${err.response?.status || 500}`);
      return false;
    }
  };

  // --- End Call ---
  const endCall = async () => {
    setIsProcessingReport(true);

    if (vapiInstance) vapiInstance.stop();
    if (timerId) clearInterval(timerId);

    const reportSuccess = await GenerateReport();

    setCallStarted(false);
    setVapiInstance(null);
    setCurrentRole(null);
    setLiveTranscript("");
    setCallDuration(0);
    setIsProcessingReport(false);

    if (reportSuccess) {
      toast.success("Report successfully generated!");
      router.replace("/dashboard");
    }
  };

  const buttonDisabled = isFetchingSession || isConnectingCall || isProcessingReport;

  // --- Render ---
  return (
    <div className="p-6 bg-gray-50 rounded-3xl border border-gray-200 shadow-md">
  {/* Loading */}
  {isFetchingSession && !sessionDetail && (
    <div className="flex flex-col items-center justify-center h-64">
      <Loader className="h-8 w-8 animate-spin text-blue-500" />
      <p className="mt-4 text-gray-500">Loading session details...</p>
    </div>
  )}

  {/* Error */}
  {error && (
    <div className="flex flex-col items-center justify-center h-64">
      <AlertTriangle className="h-8 w-8 text-red-500" />
      <p className="mt-4 text-red-600 font-semibold">{error}</p>
      <Button className="mt-4" onClick={GetSessionDetails}>Retry</Button>
    </div>
  )}

  {/* Main Content */}
  {sessionDetail && !error && (
    <>
      <div className="flex justify-between items-center">
        <h2 className="flex items-center gap-2 text-gray-700">
          <Circle className={`h-4 w-4 rounded-full ${callStarted ? "bg-green-500" : "bg-red-500"}`} />
          {callStarted ? "Connected..." : "Ready to connect"}
        </h2>
        <h2 className="font-mono text-lg text-gray-700">{formatTime(callDuration)}</h2>
      </div>

      <div className="flex flex-col items-center mt-10">
        <div className="bg-white p-4 rounded-2xl shadow-md flex flex-col items-center">
          <Image
            src={sessionDetail.selectedDoctor.image}
            alt="doctor"
            width={120}
            height={120}
            className="rounded-full border-2 border-gray-200"
          />
          <h2 className="mt-2 text-xl font-semibold text-gray-900">{sessionDetail.selectedDoctor.specialist}</h2>
          <p className="text-gray-500 text-sm">AI Medical Voice Agent</p>
        </div>

        <div className="mt-6 w-full max-w-3xl bg-white rounded-xl shadow-sm p-4 h-40 overflow-y-auto">
          {messages.slice(-4).map((msg, i) => (
            <p key={i} className={`text-sm ${msg.role === "assistant" ? "text-blue-700" : "text-gray-700"}`}>
              <strong>{msg.role}:</strong> {msg.text}
            </p>
          ))}
          {liveTranscript && (
            <p className="text-base font-semibold text-teal-600 mt-2 animate-pulse">
              <strong>{currentRole}:</strong> {liveTranscript}
            </p>
          )}
        </div>

        {!callStarted ? (
          <Button
            className="mt-6 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white"
            onClick={StartCall}
            disabled={buttonDisabled}
          >
            {isConnectingCall ? <Loader className="animate-spin h-4 w-4" /> : <PhoneCall className="h-4 w-4" />}
            Start Call
          </Button>
        ) : (
          <Button
            className="mt-6 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-400 text-white"
            variant="destructive"
            onClick={endCall}
            disabled={isProcessingReport}
          >
            {isProcessingReport ? <Loader className="animate-spin h-4 w-4" /> : <PhoneOff className="h-4 w-4" />}
            Disconnect
          </Button>
        )}
      </div>
    </>
  )}
</div>

  );
}

export default MedicalVoiceAgent;

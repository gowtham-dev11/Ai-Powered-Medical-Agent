"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2Icon } from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";

export type doctorAgent = {
  id: number;
  specialist: string;
  description: string;
  image: string;
  agentPrompt: string;
  voiceId?: string;
};

type Props = {
  doctorAgent: doctorAgent;
};

function DoctorAgentCard({ doctorAgent }: Props) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onStartConsultation = async () => {
    try {
      setLoading(true);

      const result = await axios.post("/api/session-chart", {
        notes: "New Query",
        selectedDoctor: doctorAgent,
      });

      if (result.data?.sessionId) {
        router.push(`/dashboard/medical-agent/${result.data.sessionId}`);
      }
    } catch (error) {
      console.error("Error creating session:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-black">
      {/* Doctor Image */}
      <div className="relative">
        <img
          src={doctorAgent.image}
          alt={doctorAgent.specialist}
          className="h-16 w-16 rounded-full border border-neutral-300 object-cover transition-transform duration-300 group-hover:scale-105 dark:border-neutral-700"
        />
        <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-black ring-2 ring-white dark:bg-white dark:ring-black" />
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-base font-semibold tracking-tight">
          {doctorAgent.specialist}
        </h3>

        <p className="mt-1 line-clamp-2 text-sm text-neutral-500">
          {doctorAgent.description}
        </p>

        <Button
          onClick={onStartConsultation}
          disabled={loading}
          className="mt-4 w-full justify-between rounded-xl bg-black px-4 py-2 text-white transition hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
        >
          {loading ? "Starting…" : "Start Consultation"}
          {loading ? (
            <Loader2Icon className="ml-2 h-4 w-4 animate-spin" />
          ) : (
            <ArrowRight className="ml-2 h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}

export default DoctorAgentCard;


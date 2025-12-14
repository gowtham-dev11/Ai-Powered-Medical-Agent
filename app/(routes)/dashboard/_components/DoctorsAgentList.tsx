import { AIDoctorAgents } from "@/shared/list";
import React from "react";
import DoctorsAgentCard from "./DoctorAgentCard";

function DoctorsAgentList() {
  return (
    <section className="mt-14">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            AI Specialist Doctors
          </h2>
          <p className="text-sm text-neutral-500">
            Choose an AI-powered medical expert tailored to your symptoms
          </p>
        </div>

        <span className="hidden md:inline-block rounded-full border border-neutral-300 px-3 py-1 text-xs text-neutral-600 dark:border-neutral-700 dark:text-neutral-400">
          {AIDoctorAgents.length} Specialists
        </span>
      </div>

      {/* Divider */}
      <div className="mb-6 h-px w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />

      {/* Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AIDoctorAgents.map((doctor) => (
          <DoctorsAgentCard key={doctor.id} doctorAgent={doctor} />
        ))}
      </div>
    </section>
  );
}

export default DoctorsAgentList;

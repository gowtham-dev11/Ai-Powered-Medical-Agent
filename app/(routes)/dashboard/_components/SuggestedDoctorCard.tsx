import React from "react";
import { doctorAgent } from "./DoctorAgentCard";
import Image from "next/image";

type Props = {
  doctorAgent: doctorAgent;
  setSelectedDoctor: () => void;
  selectedDoctor: doctorAgent | null;
};

function SuggestedDoctorCard({ doctorAgent, setSelectedDoctor, selectedDoctor }: Props) {
  const isSelected = selectedDoctor?.id === doctorAgent.id;

  return (
    <div
      className={`flex flex-col items-center gap-2 p-3 border rounded-lg shadow-sm cursor-pointer ${
        isSelected ? "border-blue-500" : "hover:border-blue-500"
      }`}
      onClick={setSelectedDoctor}
    >
      <Image
        src={doctorAgent.image}
        alt={doctorAgent.specialist}
        width={70}
        height={70}
        className="rounded-full"
      />
      <h2 className="font-bold text-center text-sm">{doctorAgent.specialist}</h2>
      <p className="text-xs text-center line-clamp-2">{doctorAgent.description}</p>
    </div>
  );
}

export default SuggestedDoctorCard;
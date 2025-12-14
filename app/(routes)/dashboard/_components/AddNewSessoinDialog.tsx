"use client";

import { Textarea } from "@/components/ui/textarea";
import React, { useState } from "react";
import DoctorAgentCard, { doctorAgent } from "./DoctorAgentCard";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2, Sparkles } from "lucide-react";
import axios from "axios";
import SuggestedDoctorCard from "./SuggestedDoctorCard";
import { AIDoctorAgents } from "@/shared/list";
import { useRouter } from "next/navigation";

function AddNewSessoinDialog() {
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestedDoctors, setSuggestedDoctors] = useState<string[] | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<doctorAgent | null>(null);

  const router = useRouter();

  const OnClickNext = async () => {
    try {
      setLoading(true);
      const result = await axios.post("/api/suggest-doctors", {
        notes: note,
      });
      setSuggestedDoctors(result.data.doctors);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const onStartConsultation = async () => {
    try {
      setLoading(true);
      const result = await axios.post("/api/session-chart", {
        notes: note,
        selectedDoctor: selectedDoctor,
      });

      if (result.data?.sessionId) {
        router.push("/dashboard/medical-agent/" + result.data.sessionId);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="mt-3 rounded-xl bg-black px-6 py-3 text-white shadow-lg transition hover:scale-[1.02] hover:bg-neutral-800 dark:bg-white dark:text-black">
          <Sparkles className="mr-2 h-4 w-4" />
          Consult Now
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-black">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {suggestedDoctors ? "Choose AI Specialist" : "Describe Your Symptoms"}
          </DialogTitle>

          <DialogDescription className="mt-2 text-sm text-neutral-500">
            {suggestedDoctors
              ? "Select the best AI medical specialist for your condition"
              : "Share your symptoms in detail for accurate AI analysis"}
          </DialogDescription>
        </DialogHeader>

        {/* BODY */}
        {!suggestedDoctors ? (
          <div className="mt-4">
            <Textarea
              placeholder="Example: I have had a headache and fever for 2 days..."
              className="h-[220px] resize-none rounded-xl border-neutral-300 bg-neutral-50 text-base focus:ring-black dark:border-neutral-700 dark:bg-neutral-900 dark:focus:ring-white"
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {suggestedDoctors.map((doctor, index) => {
              const matched = AIDoctorAgents.find(
                (d) => d.specialist.toLowerCase() === doctor.toLowerCase()
              );

              if (!matched) return null;

              return (
                <SuggestedDoctorCard
                  key={index}
                  doctorAgent={matched}
                  setSelectedDoctor={() => setSelectedDoctor(matched)}
                  selectedDoctor={selectedDoctor}
                />
              );
            })}
          </div>
        )}

        {/* FOOTER */}
        <DialogFooter className="mt-6 flex justify-between gap-3">
          <DialogClose asChild>
            <Button variant="outline" className="rounded-xl">
              Cancel
            </Button>
          </DialogClose>

          {!suggestedDoctors ? (
            <Button
              disabled={!note || loading}
              onClick={OnClickNext}
              className="rounded-xl bg-black px-6 text-white hover:bg-neutral-800 dark:bg-white dark:text-black"
            >
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <ArrowRight className="mr-2 h-4 w-4" />
              )}
              Analyze Symptoms
            </Button>
          ) : (
            <Button
              disabled={loading || !selectedDoctor}
              onClick={onStartConsultation}
              className="rounded-xl bg-black px-6 text-white hover:bg-neutral-800 dark:bg-white dark:text-black"
            >
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <ArrowRight className="mr-2 h-4 w-4" />
              )}
              Start Consultation
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddNewSessoinDialog;





// "use client";
// import { Textarea } from "@/components/ui/textarea";
// import React, { useState } from "react";
// import DoctorAgentCard, { doctorAgent } from "./DoctorAgentCard";
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { ArrowRight, Loader2 } from "lucide-react";
// import axios from "axios";
// import SuggestedDoctorCard from "./SuggestedDoctorCard";
// import { AIDoctorAgents } from "@/shared/list";
// import { useRouter } from "next/navigation";
// function AddNewSessoinDialog() {
//   const [note, setNote] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [suggestedDoctors, setSuggestedDoctors] = useState<string[] | null>(null);
//   const router = useRouter();

//   const OnClickNext = async () => {
//     try {
//       setLoading(true);
//       const result = await axios.post("/api/suggest-doctors", {
//         notes: note,
//       });

//       console.log(result.data);
//       setSuggestedDoctors(result.data.doctors);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const onStartConsultation=async()=>{
//       setLoading(true);
//       const result = await axios.post('/api/session-chart',{
//         notes:note,
//         selectedDoctor:selectedDoctor
//       });
//       console.log(result.data)
//       if (result.data?.sessionId){
//           console.log(result.data.sessionId);
//           router.push('/dashboard/medical-agent/'+result.data.sessionId);
//       }
//       setLoading(false);
//   }

 
//   const [selectedDoctor, setSelectedDoctor] = useState<doctorAgent | null>(null);
//   return (
//     <Dialog>
//       <DialogTrigger asChild>
//         <Button className="mt-3">+ Consult Now</Button>
//       </DialogTrigger>

//       <DialogContent>
//                   <DialogHeader>
//             <DialogTitle>Add Basic Details</DialogTitle>

//             <DialogDescription asChild>
//               {!suggestedDoctors ? (
//                 <div>
//                   <h2>Add Symptoms or Any Other Details</h2>
//                   <Textarea
//                     placeholder="Add Detail here..."
//                     className="h-[250px] mt-1"
//                     onChange={(e) => setNote(e.target.value)}
//                   />
//                 </div>
//               ) : (
//                 <div>
//                   <h2>Select the doctor</h2>
//                       <div className="grid grid-cols-2 gap-5">
//                       {suggestedDoctors.map((doctor, index) => {
//                         const matched = AIDoctorAgents.find(
//                           (d) => d.specialist.toLowerCase() === doctor.toLowerCase()
//                         );

//                         if (!matched) return null;

//                         return (
                          
//                           <SuggestedDoctorCard
//                             doctorAgent={matched}
//                             key={index}
//                             setSelectedDoctor={() => setSelectedDoctor(matched)}
//                             selectedDoctor={selectedDoctor}
//                           />
//                         );
//                       })}
//                     </div>
//                 </div>
//               )}
//             </DialogDescription>
//           </DialogHeader>

//         <DialogFooter>
//           <DialogClose asChild>
//             <Button variant={"outline"}>Cancel</Button>
//           </DialogClose>

//           {!suggestedDoctors ? (
//             <Button disabled={!note || loading} onClick={OnClickNext}>
//               Submit {loading ? <Loader2 className="animate-spin" /> : <ArrowRight />}
//             </Button>
//           ) : (
//             <Button disabled={ loading || !selectedDoctor} onClick={() => onStartConsultation()}>Start Consultation
//                {loading ? <Loader2 className="animate-spin" /> : <ArrowRight />}  
//             </Button>
//           )}
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// }

// export default AddNewSessoinDialog;
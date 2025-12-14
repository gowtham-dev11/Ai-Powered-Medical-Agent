import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
// Button import is kept, but it is NOT used as the trigger element.
import { Button } from '@/components/ui/button' 
import { SessionDetail } from '../medical-agent/[sessionId]/page'
import moment from 'moment'
import { CheckCheck, User, Stethoscope, Pill } from 'lucide-react' 

// --- Report Structure Assumption (matches your data dump) ---
type ReportData = {
    sessionId?: string; // Optional: Session ID is sometimes included
    agent?: string;     // Optional: Agent name is sometimes included
    user: string;       // <--- ADD THIS FIELD (The name of the user)
    timestamp?: string; // Optional: Timestamp is sometimes included

    chiefComplaint: string;
    severity: string;
    duration: string; 
    summary: string;
    symptoms: string[]; 
    medicationsMentioned: string[]; 
    recommendations: string[];
};

type props = {
    record: SessionDetail
}


function ViewReportDialog({ record }: props) {
    // Determine the report data type and assign it.
    // Assuming the structure is correct as per your data dump.
    let parsedReport: ReportData | null = null;
    
    // Check if the report is a non-null object (as seen in your data)
    if (record.report && typeof record.report === 'object') {
        parsedReport = record.report as unknown as ReportData;
    } else if (record.report && typeof record.report === 'string') {
        // Fallback check: if it came as a stringified object (less likely now)
        try {
            parsedReport = JSON.parse(record.report) as ReportData;
        } catch (e) {
            console.error("Failed to parse stringified report JSON:", e);
        }
    }


    if (!parsedReport) {
        // Fallback for missing report data
        return (
            <Dialog>
                <DialogTrigger asChild>
                    {/* Display a "Missing" link if the data is corrupted */}
                    <span 
                        className="text-sm text-red-500 hover:text-red-700 cursor-pointer hover:underline"
                        role="button" 
                    >
                        Report Missing
                    </span>
                </DialogTrigger>
                <DialogContent>
                    <div className="p-4 text-center">
                        <p className="text-red-500 font-bold">Error: Report data is missing or corrupted.</p>
                        <p className="text-sm text-gray-500 mt-2">Could not load the generated medical report.</p>
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

return (
// Using a single <div> wrapper for stable component rendering within the TableCell
 <div className="inline-block"> 
     <Dialog>
         {/* 🎯 FIX FOR 'React.Children.only': Use a simple <span> tag 
                instead of the custom <Button /> for the DialogTrigger. 
                This element is guaranteed to be a single root child.
            */}
<DialogTrigger asChild>
    <span 
        className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer hover:underline"
        role="button" 
    >
        View Report
    </span>
</DialogTrigger>

<DialogContent className="max-w-3xl overflow-y-auto max-h-[90vh]">
                {/* Header Section */}
             <DialogHeader className="p-2 border-b">
                     <DialogTitle className="flex items-center justify-center text-xl font-semibold gap-2 py-2">
                        <Stethoscope className="h-5 w-5 text-blue-600" />
                             Medical AI Voice Agent Report
                 </DialogTitle>
             </DialogHeader>
                
                {/* Main Report Body */}
                <div className="px-6 pb-6 space-y-6">

                    {/* 1. Session Info */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-bold border-b border-blue-600 pb-1 flex items-center gap-2 text-blue-600">
                            <User className="h-4 w-4" />Session Info
                        </h3>
                        <div className="grid grid-cols-2 text-sm">
                            {/* Left Column */}
                            <div>
                                <p><span className='font-bold'>Doctor:</span> {record.selectedDoctor?.specialist}</p>
                                <p><span className='font-bold'>Consulted On:</span> {moment(record?.createdOn).format('MMMM Do YYYY, h:mm a')}</p>
                            </div>
                            {/* Right Column */}
                            <div>
                                <p><span className='font-bold'>User:</span> {parsedReport.user}</p> {/* Use the name from the report data */}
                                <p><span className='font-bold'>Agent:</span> {record.selectedDoctor?.specialist} AI</p>
                            </div>
                        </div>
                    </div>

                    {/* 2. Chief Complaint */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-bold border-b border-blue-600 pb-1 text-blue-600">
                            Chief Complaint
                        </h3>
                        <p className="text-sm">
                            <span className='font-bold'>User reports:</span> {parsedReport.chiefComplaint}
                        </p>
                    </div>

                    {/* 3. Summary */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-bold border-b border-blue-600 pb-1 text-blue-600">
                            Summary
                        </h3>
                        <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {parsedReport.summary}
                        </p>
                    </div>
                    
                    {/* 4. Symptoms */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-bold border-b border-blue-600 pb-1 text-blue-600">
                            Symptoms
                        </h3>
                        <ul className="list-disc pl-5 text-sm space-y-1">
                            {parsedReport.symptoms?.map((symptom, index) => (
                                <li key={index}>{symptom}</li>
                            ))}
                        </ul>
                    </div>

                    {/* 5. Duration & Severity */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-bold border-b border-blue-600 pb-1 text-blue-600">
                            Duration & Severity
                        </h3>
                        <div className="grid grid-cols-2 text-sm">
                            <p><span className='font-bold'>Duration:</span> {parsedReport.duration || 'Not specified'}</p>
                            <p><span className='font-bold'>Severity:</span> {parsedReport.severity || 'Not specified'}</p>
                        </div>
                    </div>

                    {/* 6. Medications Mentioned */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-bold border-b border-blue-600 pb-1 flex items-center gap-2 text-blue-600">
                            <Pill className="h-4 w-4" /> Medications Mentioned
                        </h3>
                        <ul className="list-disc pl-5 text-sm space-y-1">
                            {parsedReport.medicationsMentioned?.map((med, index) => (
                                <li key={index}>{med}</li>
                            ))}
                        </ul>
                    </div>
                    
                    {/* 7. Recommendations */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-bold border-b border-blue-600 pb-1 flex items-center gap-2 text-blue-600">
                            <CheckCheck className="h-4 w-4" /> Recommendations
                        </h3>
                        <ul className="list-disc pl-5 text-sm space-y-1">
                            {parsedReport.recommendations?.map((rec, index) => (
                                <li key={index}>{rec}</li>
                            ))}
                        </ul>
                    </div>
                    
                    {/* Disclaimer Footer */}
                    <p className="text-xs text-center text-gray-500 pt-4 border-t mt-6">
                        This report was generated by an AI Medical Assistant for informational purposes only and is not a substitute for professional medical advice.
                    </p>
                </div>
         </DialogContent>
     </Dialog>
    </div>
 )
}

export default ViewReportDialog

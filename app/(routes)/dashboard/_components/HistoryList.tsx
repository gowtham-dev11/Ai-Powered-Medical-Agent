"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import AddNewSessoinDialog from "./AddNewSessoinDialog";
import axios from "axios";
import HistoryTable from "./HistoryTable";
import { SessionDetail } from "../medical-agent/[sessionId]/page";

function HistoryList() {
  const [historyList, setHistoryList] = useState<SessionDetail[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    GetHistoryList();
  }, []);

  const GetHistoryList = async () => {
    try {
      setLoading(true);
      const result = await axios.get("/api/session-chart?sessionId=all");
      setHistoryList(result.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // DELETE HANDLER (removes from DB + UI)
  const deleteReport = async (sessionId: string) => {
    try {
      await axios.delete(`/api/session-chart?sessionId=${sessionId}`);

      // Remove from UI
      setHistoryList((prev) =>
        prev.filter((item) => item.sessionId !== sessionId)
      );
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
    <div className="mt-10">
      {loading ? (
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-black">
          <div className="space-y-4 animate-pulse">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-xl border border-neutral-200 p-4 dark:border-neutral-800"
              >
                <div className="space-y-2">
                  <div className="h-4 w-40 rounded bg-neutral-200 dark:bg-neutral-700" />
                  <div className="h-3 w-28 rounded bg-neutral-200 dark:bg-neutral-700" />
                </div>
                <div className="h-8 w-24 rounded bg-neutral-200 dark:bg-neutral-700" />
              </div>
            ))}
          </div>
        </div>
      ) : historyList.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
          <div className="rounded-full border border-neutral-300 bg-white p-5 dark:border-neutral-700 dark:bg-black">
            <Image
              src="/medical-assistance.png"
              alt="No consultations"
              width={120}
              height={120}
              className="opacity-90"
            />
          </div>

          <h2 className="mt-2 text-xl font-semibold">No Consultations Yet</h2>

          <p className="max-w-md text-sm text-neutral-500">
            You haven’t started any medical consultations yet. Begin your first
            AI-powered consultation to receive expert guidance.
          </p>

          <AddNewSessoinDialog />
        </div>
      ) : (
        <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-black">
          <HistoryTable historyList={historyList} onDelete={deleteReport} />
        </div>
      )}
    </div>
  );
}

export default HistoryList;
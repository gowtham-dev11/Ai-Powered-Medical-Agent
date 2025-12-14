import React from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SessionDetail } from '../medical-agent/[sessionId]/page'
import moment from 'moment'
import ViewReportDialog from './ViewReportDialog'
import { Trash2 } from "lucide-react"
import { Button } from '@/components/ui/button'

type Props = {
  historyList: SessionDetail[],
  onDelete: (sessionId: string) => void
}

function HistoryTable({ historyList, onDelete }: Props) {
  return (
    <div>
      <Table>
        <TableCaption>Previous Consultation Reports</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>AI Medical Specialist</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {historyList.map((record: SessionDetail, index: number) => (
            <TableRow key={index}>
              <TableCell className="font-medium">
                {record.selectedDoctor?.specialist ?? "No doctor selected"}
              </TableCell>

              <TableCell>{record.notes ?? "No notes"}</TableCell>

              <TableCell>
                {moment(new Date(record.createdOn ?? "N/A")).fromNow()}
              </TableCell>

              <TableCell className="text-right flex justify-end gap-2">
                {/* View Report */}
                <ViewReportDialog record={record} />

                {/* Delete Button */}
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => onDelete(record.sessionId)}
                  className="flex items-center gap-1"
                >
                  <Trash2 size={16} />
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default HistoryTable
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Dummy attendance data for Feb 2026
const attendanceData: Record<number, "present" | "absent" | "leave" | "holiday"> = {
  1: "present", 2: "present", 3: "present", 4: "present", 5: "present",
  6: "holiday", 7: "holiday", 8: "absent", 9: "present", 10: "present",
  11: "present", 12: "leave", 13: "holiday", 14: "holiday", 15: "present",
  16: "present",
};

const statusColors: Record<string, string> = {
  present: "bg-success text-success-foreground",
  absent: "bg-destructive text-destructive-foreground",
  leave: "bg-warning text-warning-foreground",
  holiday: "bg-muted text-muted-foreground",
};

const statusDot: Record<string, string> = {
  present: "bg-success",
  absent: "bg-destructive",
  leave: "bg-warning",
  holiday: "bg-muted-foreground/40",
};

const Attendance = () => {
  const [month, setMonth] = useState(1); // Feb
  const [year] = useState(2026);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const totalPresent = Object.values(attendanceData).filter(v => v === "present").length;
  const totalAbsent = Object.values(attendanceData).filter(v => v === "absent").length;
  const totalLeave = Object.values(attendanceData).filter(v => v === "leave").length;
  const totalWorking = totalPresent + totalAbsent + totalLeave;
  const percentage = totalWorking > 0 ? Math.round((totalPresent / totalWorking) * 100) : 0;

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Attendance" subtitle="Track your attendance" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Summary */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2">
            <div className="stat-card text-center">
              <p className="text-lg font-bold text-success">{percentage}%</p>
              <p className="text-[10px] text-muted-foreground">Overall</p>
            </div>
            <div className="stat-card text-center">
              <p className="text-lg font-bold text-success">{totalPresent}</p>
              <p className="text-[10px] text-muted-foreground">Present</p>
            </div>
            <div className="stat-card text-center">
              <p className="text-lg font-bold text-destructive">{totalAbsent}</p>
              <p className="text-[10px] text-muted-foreground">Absent</p>
            </div>
            <div className="stat-card text-center">
              <p className="text-lg font-bold text-warning">{totalLeave}</p>
              <p className="text-[10px] text-muted-foreground">Leave</p>
            </div>
          </motion.div>

          {/* Calendar */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card">
            {/* Month nav */}
            <div className="flex items-center justify-between mb-3">
              <button onClick={() => setMonth(m => Math.max(0, m - 1))} className="p-1 rounded-lg hover:bg-muted">
                <ChevronLeft size={16} className="text-muted-foreground" />
              </button>
              <h3 className="text-sm font-semibold text-foreground">{months[month]} {year}</h3>
              <button onClick={() => setMonth(m => Math.min(11, m + 1))} className="p-1 rounded-lg hover:bg-muted">
                <ChevronRight size={16} className="text-muted-foreground" />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 gap-1 mb-1">
              {dayNames.map(d => (
                <div key={d} className="text-center text-[10px] font-medium text-muted-foreground py-1">{d}</div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const status = attendanceData[day];
                return (
                  <div
                    key={day}
                    className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium ${
                      status ? statusColors[status] : "text-foreground"
                    }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-border">
              {Object.entries(statusDot).map(([key, cls]) => (
                <div key={key} className="flex items-center gap-1">
                  <span className={`w-2 h-2 rounded-full ${cls}`} />
                  <span className="text-[10px] text-muted-foreground capitalize">{key}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Attendance;

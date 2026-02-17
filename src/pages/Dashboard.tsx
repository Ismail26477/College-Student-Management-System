import { motion } from "framer-motion";
import { Bell, CreditCard, BookOpen, FileText, ClipboardList, ChevronRight, CalendarCheck, Clock, Award, MessageCircle, CalendarDays, ClipboardCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomTabs from "@/components/BottomTabs";

const quickActions = [
  { icon: CreditCard, label: "Pay Fees", color: "bg-primary/10 text-primary", path: "/fees" },
  { icon: BookOpen, label: "Library", color: "bg-accent/10 text-accent", path: "/library" },
  { icon: FileText, label: "Documents", color: "bg-warning/10 text-warning", path: "/documents" },
  { icon: ClipboardList, label: "Admission", color: "bg-success/10 text-success", path: "/admissions" },
  { icon: CalendarCheck, label: "Attendance", color: "bg-info/10 text-info", path: "/attendance" },
  { icon: Clock, label: "Timetable", color: "bg-accent/10 text-accent", path: "/timetable" },
  { icon: Award, label: "Results", color: "bg-warning/10 text-warning", path: "/results" },
  { icon: MessageCircle, label: "Chat", color: "bg-primary/10 text-primary", path: "/chat" },
  { icon: ClipboardCheck, label: "Assignments", color: "bg-destructive/10 text-destructive", path: "/assignments" },
  { icon: CalendarDays, label: "Events", color: "bg-success/10 text-success", path: "/events" },
];

const announcements = [
  { title: "Mid-Term Exam Schedule Released", date: "Feb 15, 2026", type: "exam" },
  { title: "Library Fine Waiver — This Week Only", date: "Feb 14, 2026", type: "library" },
  { title: "Sports Day Registration Open", date: "Feb 12, 2026", type: "event" },
];

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        {/* Header */}
        <div className="page-header flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold text-primary-foreground">
              AS
            </div>
            <div>
              <p className="page-header-subtitle">Good Morning 👋</p>
              <h1 className="page-header-title">Arjun Sharma</h1>
            </div>
          </div>
          <button
            onClick={() => navigate("/notifications")}
            className="relative p-2 rounded-lg hover:bg-white/10"
          >
            <Bell size={18} className="text-primary-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Institute Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="stat-card"
          >
            <p className="text-xs text-muted-foreground">Institute</p>
            <p className="text-sm font-semibold text-foreground">ABC Institute of Technology</p>
            <p className="text-xs text-muted-foreground mt-0.5">Course: B.Tech CSE — Semester 4</p>
          </motion.div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-3">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="stat-card"
            >
              <p className="text-xs text-muted-foreground">Fees Due</p>
              <p className="text-lg font-bold text-destructive">₹25,000</p>
              <p className="text-xs text-muted-foreground">Due: Mar 15</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="stat-card"
            >
              <p className="text-xs text-muted-foreground">Library Books</p>
              <p className="text-lg font-bold text-foreground">3</p>
              <p className="text-xs text-destructive">1 overdue</p>
            </motion.div>
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-sm font-semibold text-foreground mb-2.5">Quick Actions</h2>
            <div className="grid grid-cols-4 gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => navigate(action.path)}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-card border border-border hover:shadow-sm transition active:scale-95"
                >
                  <div className={`p-2 rounded-lg ${action.color}`}>
                    <action.icon size={18} />
                  </div>
                  <span className="text-[10px] font-medium text-foreground">{action.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Announcements */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-sm font-semibold text-foreground">Announcements</h2>
              <button className="text-xs text-primary font-medium">View All</button>
            </div>
            <div className="space-y-2">
              {announcements.map((item, i) => (
                <div key={i} className="stat-card flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                  <ChevronRight size={16} className="text-muted-foreground flex-shrink-0 ml-2" />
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

export default Dashboard;

import { motion } from "framer-motion";
import { CreditCard, BookOpen, GraduationCap, Megaphone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const notifications = [
  { icon: CreditCard, title: "Fee Payment Reminder", desc: "₹25,000 due on Mar 15, 2026", time: "2h ago", read: false, color: "bg-destructive/10 text-destructive" },
  { icon: BookOpen, title: "Book Overdue", desc: "Data Structures & Algorithms is overdue", time: "5h ago", read: false, color: "bg-warning/10 text-warning" },
  { icon: Megaphone, title: "Exam Schedule Released", desc: "Mid-term exam schedule is now available", time: "1d ago", read: true, color: "bg-primary/10 text-primary" },
  { icon: GraduationCap, title: "Result Published", desc: "Semester 3 results are out", time: "3d ago", read: true, color: "bg-success/10 text-success" },
  { icon: Megaphone, title: "Sports Day Registration", desc: "Register before Feb 20, 2026", time: "5d ago", read: true, color: "bg-primary/10 text-primary" },
];

const Notifications = () => {
  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Notifications" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-2">
          {notifications.map((n, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className={`stat-card flex items-start gap-3 ${!n.read ? "border-l-2 border-l-primary" : ""}`}
            >
              <div className={`p-2 rounded-lg ${n.color} mt-0.5`}>
                <n.icon size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className={`text-sm font-medium ${n.read ? "text-foreground" : "text-foreground"}`}>{n.title}</p>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{n.desc}</p>
                <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Notifications;

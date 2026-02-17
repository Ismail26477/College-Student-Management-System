import { motion } from "framer-motion";
import { ChevronRight, Bell, Shield, HelpCircle, LogOut, Moon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import BottomTabs from "@/components/BottomTabs";

const menuItems = [
  { icon: Bell, label: "Notifications", path: "/notifications" },
  { icon: Shield, label: "Privacy & Security", path: "#" },
  { icon: Moon, label: "Appearance", path: "#" },
  { icon: HelpCircle, label: "Help & Support", path: "#" },
];

const Profile = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen justify-center bg-muted/40">
      <div className="mobile-container flex flex-col">
        <PageHeader title="Profile" showBack />

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20 space-y-4">
          {/* Student Info */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="stat-card flex items-center gap-3">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
              AS
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">Arjun Sharma</h3>
              <p className="text-xs text-muted-foreground">STU-2024-0042 · B.Tech CSE</p>
              <p className="text-xs text-muted-foreground">ABC Institute of Technology</p>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Personal Details</h3>
            <div className="grid grid-cols-2 gap-y-2.5 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="font-medium text-foreground">arjun@email.com</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="font-medium text-foreground">+91 98765 43210</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Date of Birth</p>
                <p className="font-medium text-foreground">Mar 15, 2004</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Blood Group</p>
                <p className="font-medium text-foreground">O+</p>
              </div>
            </div>
          </motion.div>

          {/* Menu */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="stat-card space-y-0.5">
            {menuItems.map((item, i) => (
              <button
                key={i}
                onClick={() => item.path !== "#" && navigate(item.path)}
                className="w-full flex items-center justify-between py-2.5 hover:bg-muted/50 rounded-lg px-1 transition"
              >
                <div className="flex items-center gap-2.5">
                  <item.icon size={16} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                </div>
                <ChevronRight size={14} className="text-muted-foreground" />
              </button>
            ))}
          </motion.div>

          {/* Logout */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <button
              onClick={() => navigate("/")}
              className="w-full stat-card flex items-center justify-center gap-2 py-3 text-destructive font-semibold text-sm active:scale-[0.98] transition"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </motion.div>
        </div>

        <BottomTabs />
      </div>
    </div>
  );
};

export default Profile;

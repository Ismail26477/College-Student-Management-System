import { useLocation, useNavigate } from "react-router-dom";
import { Home, BookOpen, CreditCard, Library, FileText, User } from "lucide-react";

const tabs = [
  { path: "/dashboard", label: "Home", icon: Home },
  { path: "/admissions", label: "Admission", icon: BookOpen },
  { path: "/fees", label: "Fees", icon: CreditCard },
  { path: "/library", label: "Library", icon: Library },
  { path: "/documents", label: "Docs", icon: FileText },
  { path: "/profile", label: "Profile", icon: User },
];

const BottomTabs = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="tab-bar">
      <div className="flex justify-around items-center">
        {tabs.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`tab-item ${isActive ? "active" : ""}`}
            >
              <div className={`p-1 rounded-lg transition-colors ${isActive ? "bg-primary/10" : ""}`}>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.8} />
              </div>
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomTabs;

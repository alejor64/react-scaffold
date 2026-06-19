import { Outlet, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/store/useAuth";
import { ROUTES } from "@/lib/config/routes";
import { NAV_ITEMS } from "@/lib/config/nav";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function AppLayout() {
  const { t } = useTranslation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate(ROUTES.LOGIN);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <Link to={ROUTES.HOME} className="text-base font-semibold">
              {t("app.name")}
            </Link>
            <nav className="flex items-center gap-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.key}
                  to={item.to}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  <item.icon className="h-4 w-4" strokeWidth={1.75} />
                  {t(item.label)}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" strokeWidth={1.75} />
              {t("app.logout")}
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}

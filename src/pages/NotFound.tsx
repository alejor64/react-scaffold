import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/config/routes";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <h1 className="text-6xl font-semibold tracking-tight">404</h1>
      <h2 className="mt-4 text-2xl font-semibold">{t("notFound.title")}</h2>
      <p className="mt-2 text-muted-foreground">{t("notFound.description")}</p>
      <Button asChild className="mt-6">
        <Link to={ROUTES.LANDING}>{t("notFound.back")}</Link>
      </Button>
    </div>
  );
}

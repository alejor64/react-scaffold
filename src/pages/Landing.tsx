import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/config/routes";

export default function Landing() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          {t("landing.heroTitle")}
        </h1>
        <p className="mt-4 text-base text-muted-foreground">{t("landing.heroSubtitle")}</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild size="lg">
            <Link to={ROUTES.LOGIN}>{t("landing.signIn")}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

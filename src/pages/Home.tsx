import { useTranslation } from "react-i18next";
import PageHeader from "@/components/layout/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHeader title={t("app.headerTitle")} description={t("app.tagline")} />
      <Card>
        <CardHeader>
          <CardTitle>{t("app.name")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{t("landing.heroSubtitle")}</p>
        </CardContent>
      </Card>
    </>
  );
}

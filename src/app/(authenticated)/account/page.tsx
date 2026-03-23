import PageLayout from "@/components/landing/PageLayout";

export default function AccountPage() {
  return (
    <PageLayout>
      <div className="py-12 text-center">
        <h1 className="glow-text text-3xl font-bold">Account</h1>
        <p className="text-muted-foreground mt-4">Signed-in area — extend with profile and settings.</p>
      </div>
    </PageLayout>
  );
}

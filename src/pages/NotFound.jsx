import { ArrowLeft } from "lucide-react";
import PageLayout from "../components/layout/PageLayout";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <PageLayout title="Page Not Found — NuroAI">
      <section className="pt-32 pb-24 lg:pt-40 lg:pb-32 bg-canvas">
        <div className="container-page max-w-xl mx-auto text-center space-y-5">
          <span className="inline-block rounded-full bg-brand-50 border border-brand-200 px-3.5 py-1 text-xs font-mono text-brand-700">
            404
          </span>
          <h1 className="display-h2 text-slate-950">Page Not Found</h1>
          <p className="text-base text-slate-600">
            The page you requested does not exist or has moved in the NuroAI redesign.
          </p>
          <div className="pt-2">
            <Button to="/" variant="primary">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

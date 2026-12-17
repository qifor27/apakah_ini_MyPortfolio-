import { Link } from "react-router-dom";
import { PageLayout } from "@/components/PageLayout";

export const NotFound = () => {
  return (
    <PageLayout>
      <div className="container max-w-4xl py-16 text-center">
        <p className="text-primary font-semibold mb-2">404</p>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Page not found</h1>
        <p className="text-muted-foreground mb-8">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link to="/" className="cosmic-button inline-flex">
          Back to Home
        </Link>
      </div>
    </PageLayout>
  );
};

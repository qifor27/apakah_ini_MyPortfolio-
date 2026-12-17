/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { ExternalLink, X } from "lucide-react";
import { formatMonth } from "@/lib/utils";

export const AchievementModal = ({ achievement, onClose }) => {
  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const fields = [
    { label: "Credential ID", value: achievement.credentialId },
    { label: "Type", value: achievement.type },
    { label: "Category", value: achievement.category },
    { label: "Issue Date", value: formatMonth(achievement.issueDate) },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="achievement-title"
        onClick={(event) => event.stopPropagation()}
        className="bg-card rounded-xl overflow-hidden w-full max-w-5xl max-h-[90vh] overflow-y-auto grid md:grid-cols-[2fr_1fr] text-left"
      >
        {achievement.image ? (
          <img
            src={achievement.image}
            alt={achievement.title}
            className="w-full h-full object-contain bg-white"
          />
        ) : (
          <div className="min-h-48 bg-secondary flex items-center justify-center p-6 text-center text-muted-foreground">
            Certificate image not provided
          </div>
        )}

        <div className="relative p-6">
          <button
            autoFocus
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 p-2 rounded-full bg-background/60 hover:text-primary transition-colors"
          >
            <X size={18} />
          </button>

          <h2 id="achievement-title" className="text-xl font-bold pr-10 mb-1">
            {achievement.title}
          </h2>
          <p className="text-muted-foreground mb-6">{achievement.issuer}</p>

          <dl className="space-y-4">
            {fields
              .filter((field) => field.value)
              .map((field) => (
                <div key={field.label}>
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                    {field.label}
                  </dt>
                  <dd className="text-sm break-words">{field.value}</dd>
                </div>
              ))}
          </dl>

          {achievement.description && (
            <p className="text-sm text-muted-foreground mt-6 leading-relaxed">
              {achievement.description}
            </p>
          )}

          {achievement.credentialUrl && (
            <a
              href={achievement.credentialUrl}
              target="_blank"
              rel="noreferrer"
              className="cosmic-button inline-flex items-center gap-2 mt-6 text-sm"
            >
              Show Credential <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

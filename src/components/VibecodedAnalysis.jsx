/* eslint-disable react/prop-types */
import { ChevronDown, ChevronRight, ShieldCheck } from "lucide-react";
import { formatIDR } from "@/lib/utils";
import { DetailSection } from "./DetailSection";

const InfoCard = ({ label, children }) => (
  <div className="bg-card border border-border rounded-lg p-5">
    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
      {label}
    </p>
    <p className="text-sm leading-relaxed">{children}</p>
  </div>
);

export const VibecodedAnalysis = ({ project }) => {
  const { business, infrastructure, aiWorkflow } = project;
  const totalCost = infrastructure?.costs?.reduce(
    (sum, cost) => sum + cost.monthly,
    0
  );

  return (
    <>
      {business && (
        <DetailSection title="📊 Business Analysis">
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {business.problem && (
              <InfoCard label="Problem">{business.problem}</InfoCard>
            )}
            {business.targetUsers && (
              <InfoCard label="Target Users">{business.targetUsers}</InfoCard>
            )}
            {business.valueProposition && (
              <InfoCard label="Value Proposition">
                {business.valueProposition}
              </InfoCard>
            )}
            {business.revenueModel && (
              <InfoCard label="Revenue Model">{business.revenueModel}</InfoCard>
            )}
          </div>

          {business.competitors?.length > 0 && (
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-border rounded-lg">
                <thead className="bg-card">
                  <tr>
                    <th className="p-3 text-left">Competitor</th>
                    <th className="p-3 text-left">Strength</th>
                    <th className="p-3 text-left">Weakness</th>
                  </tr>
                </thead>
                <tbody>
                  {business.competitors.map((competitor) => (
                    <tr key={competitor.name} className="border-t border-border">
                      <td className="p-3 font-medium">{competitor.name}</td>
                      <td className="p-3 text-muted-foreground">
                        {competitor.strength}
                      </td>
                      <td className="p-3 text-muted-foreground">
                        {competitor.weakness}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {business.metrics?.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {business.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="gradient-border p-5 text-center"
                >
                  <p className="text-2xl font-bold text-primary">
                    {metric.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </DetailSection>
      )}

      {infrastructure && (
        <DetailSection title="🏗️ Infrastructure">
          {infrastructure.architecture?.length > 0 && (
            <div className="flex flex-col md:flex-row md:flex-wrap items-center gap-2 mb-8">
              {infrastructure.architecture.map((node, index) => (
                <div
                  key={node}
                  className="flex flex-col md:flex-row items-center gap-2"
                >
                  <span className="px-4 py-2 rounded-lg bg-card border border-primary/40 text-sm font-medium">
                    {node}
                  </span>
                  {index < infrastructure.architecture.length - 1 && (
                    <>
                      <ChevronRight
                        size={18}
                        className="hidden md:block text-primary"
                      />
                      <ChevronDown
                        size={18}
                        className="md:hidden text-primary"
                      />
                    </>
                  )}
                </div>
              ))}
            </div>
          )}

          {infrastructure.stack?.length > 0 && (
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-border rounded-lg">
                <thead className="bg-card">
                  <tr>
                    <th className="p-3 text-left">Layer</th>
                    <th className="p-3 text-left">Technology</th>
                    <th className="p-3 text-left">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {infrastructure.stack.map((item) => (
                    <tr key={item.layer} className="border-t border-border">
                      <td className="p-3 font-medium">{item.layer}</td>
                      <td className="p-3">{item.tech}</td>
                      <td className="p-3 text-muted-foreground">
                        {item.reason}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            {infrastructure.costs?.length > 0 && (
              <div className="bg-card border border-border rounded-lg p-5">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  Monthly Cost Estimate
                </p>
                <ul className="space-y-2 text-sm">
                  {infrastructure.costs.map((cost) => (
                    <li key={cost.item} className="flex justify-between gap-4">
                      <span>{cost.item}</span>
                      <span>{formatIDR(cost.monthly)}</span>
                    </li>
                  ))}
                  <li className="flex justify-between gap-4 border-t border-border pt-2 font-bold">
                    <span>Total</span>
                    <span className="text-primary">{formatIDR(totalCost)}</span>
                  </li>
                </ul>
              </div>
            )}

            {infrastructure.scaling && (
              <InfoCard label="Scaling Plan">{infrastructure.scaling}</InfoCard>
            )}
          </div>

          {infrastructure.security?.length > 0 && (
            <ul className="mt-6 space-y-2">
              {infrastructure.security.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm">
                  <ShieldCheck
                    size={18}
                    className="text-primary shrink-0 mt-0.5"
                  />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </DetailSection>
      )}

      {aiWorkflow && (
        <DetailSection title="🤖 How I Built It with AI">
          {aiWorkflow.tools?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {aiWorkflow.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}

          {aiWorkflow.steps?.length > 0 && (
            <ol className="space-y-3 mb-6">
              {aiWorkflow.steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm">
                  <span className="flex items-center justify-center w-6 h-6 shrink-0 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          )}

          {aiWorkflow.manualReview && (
            <InfoCard label="Manually Reviewed">
              {aiWorkflow.manualReview}
            </InfoCard>
          )}
        </DetailSection>
      )}
    </>
  );
};

import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { AchievementModal } from "@/components/AchievementModal";
import { PageLayout } from "@/components/PageLayout";
import { achievements } from "@/data/achievements";
import { formatMonth } from "@/lib/utils";

const types = [...new Set(achievements.map((achievement) => achievement.type))];
const categories = [
  ...new Set(achievements.map((achievement) => achievement.category)),
];
const sorted = [...achievements].sort((a, b) =>
  b.issueDate.localeCompare(a.issueDate)
);

const selectClass =
  "w-full px-4 py-2 rounded-lg bg-card border border-border text-sm focus:outline-hidden focus:ring-2 focus:ring-primary";

export const Achievements = () => {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState(null);

  const q = query.trim().toLowerCase();
  const filtered = sorted.filter(
    (achievement) =>
      (!type || achievement.type === type) &&
      (!category || achievement.category === category) &&
      (!q ||
        achievement.title.toLowerCase().includes(q) ||
        achievement.issuer.toLowerCase().includes(q))
  );

  return (
    <PageLayout>
      <div className="container max-w-5xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          My <span className="text-primary">Achievements</span>
        </h1>
        <p className="text-muted-foreground mb-8">
          Certificates, courses, internships, and competitions I&apos;ve
          completed.
        </p>

        <div className="border-t border-dashed border-border mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-4 mb-4">
          <label className="relative">
            <span className="sr-only">Search achievements</span>
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search..."
              className={`${selectClass} pl-9`}
            />
          </label>

          <select
            aria-label="Filter by type"
            value={type}
            onChange={(event) => setType(event.target.value)}
            className={selectClass}
          >
            <option value="">All Types</option>
            {types.map((achievementType) => (
              <option key={achievementType} value={achievementType}>
                {achievementType}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className={selectClass}
          >
            <option value="">All Categories</option>
            {categories.map((achievementCategory) => (
              <option key={achievementCategory} value={achievementCategory}>
                {achievementCategory}
              </option>
            ))}
          </select>
        </div>

        <p className="text-sm text-muted-foreground mb-6">
          Total: {filtered.length}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((achievement) => (
            <button
              key={achievement.id}
              onClick={() => setSelected(achievement)}
              className="group bg-card rounded-lg overflow-hidden border border-border shadow-xs card-hover text-left flex flex-col"
            >
              <div className="relative h-44 overflow-hidden bg-white">
                {achievement.image ? (
                  <img
                    src={achievement.image}
                    alt={achievement.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-secondary flex items-center justify-center p-6 text-center text-muted-foreground">
                    Certificate image not provided
                  </div>
                )}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-medium">
                  View detail <ArrowRight size={16} />
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                {achievement.credentialId && (
                  <p className="text-xs text-muted-foreground mb-2 truncate">
                    {achievement.credentialId}
                  </p>
                )}
                <h3 className="font-semibold mb-1 line-clamp-2">
                  {achievement.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {achievement.issuer}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {[achievement.type, achievement.category].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mt-auto pt-4 border-t border-border text-xs uppercase tracking-wider text-muted-foreground">
                  Issued on {formatMonth(achievement.issueDate)}
                </p>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-muted-foreground text-center py-16">
            No achievements found.
          </p>
        )}
      </div>

      {selected && (
        <AchievementModal
          achievement={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </PageLayout>
  );
};

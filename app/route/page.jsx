import { routeData } from "@/data/route";
import StageSection from "@/components/StageSection";

export default function RoutePage() {
  return (
    <div>
      {/* Page Header */}
      <section className="py-16 text-center max-w-3xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-6">
          {routeData.raceTitle}
        </h1>
        <p className="text-lg">
          {routeData.raceDescription}
        </p>
      </section>

      {/* Stages */}
      {routeData.stages.map((stage, index) => (
        <StageSection
          key={stage.id}
          stage={stage}
          index={index}
        />
      ))}
    </div>
  );
}

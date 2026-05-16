import ExercisePlan from "@/components/ExercisePlan";
import { getRoutine } from "@/app/data/routines";
import { notFound } from "next/navigation";

export default function HombreRoutinePage({ params }: { params: { routineId: string } }) {
  const routine = getRoutine("hombre", params.routineId);
  if (!routine) notFound();

  return (
    <ExercisePlan
      title={routine.title}
      subtitle={routine.subtitle}
      themeColor="brand"
      plan={routine.plan}
    />
  );
}

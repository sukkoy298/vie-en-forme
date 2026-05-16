import ExercisePlan from "@/components/ExercisePlan";
import { getRoutine } from "@/app/data/routines";
import { notFound } from "next/navigation";

export default function MujerRoutinePage({ params }: { params: { routineId: string } }) {
  const routine = getRoutine("mujer", params.routineId);
  if (!routine) notFound();

  return (
    <ExercisePlan
      title={routine.title}
      subtitle={routine.subtitle}
      themeColor="accent"
      plan={routine.plan}
    />
  );
}

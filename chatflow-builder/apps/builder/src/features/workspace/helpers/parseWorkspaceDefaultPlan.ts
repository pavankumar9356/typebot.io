import { env } from "@typebot-clone.io/env";
import { Plan } from "@typebot-clone.io/prisma/enum";

export const parseWorkspaceDefaultPlan = (userEmail: string) => {
  if (env.ADMIN_EMAIL && Array.isArray(env.ADMIN_EMAIL) && env.ADMIN_EMAIL.some((email) => email === userEmail))
    return Plan.UNLIMITED;
  const defaultPlan = env.DEFAULT_WORKSPACE_PLAN as Plan;
  if (defaultPlan && Object.values(Plan).includes(defaultPlan))
    return defaultPlan;
  return Plan.FREE;
};
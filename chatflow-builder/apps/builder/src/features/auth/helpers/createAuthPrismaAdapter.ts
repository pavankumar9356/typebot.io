import type { Adapter } from "@auth/core/adapters";
import { createId} from "@paralleldrive/cuid2";
import type { PrismaClient } from "@typebot-clone.io/prisma/types";
import { env } from "@typebot-clone.io/env";
import { getNewUserInvitations } from "@/features/auth/helpers/getNewUserInvitations";
import { WorkspaceRole } from "@typebot-clone.io/prisma/enum";
import { parseWorkspaceDefaultPlan } from "@/features/workspace/helpers/parseWorkspaceDefaultPlan";

export const createAuthPrismaAdapter = (p: PrismaClient): Adapter => ({
  createUser: async (data) => {
    if(!data.email){
      throw new Error("Provider did not forward email but it is required");
    }
    const user = { id: createId(), email: data.email };
    const {invitations, workspaceInvitations} = await getNewUserInvitations(p, user.email)
    if(env.DISABLE_SIGNUP && env.ADMIN_EMAIL?.every((email: string) => email !== user.email) && invitations.length === 0 && workspaceInvitations.length === 0){
      throw Error("New users are forbidden")
    }

    const newWorkspaceData = {
      name: data.name ? `${data.name}'s workspace` : `My workspace`,
      plan: parseWorkspaceDefaultPlan(data.email)
    };

    const createdUser = await p.user.create({
      data: {
        ...data,
        id: user.id,
        workspaces: workspaceInvitations.length > 0 ? undefined : {
          create: {
            role: WorkspaceRole.ADMIN,
            workspace: {
              create: newWorkspaceData
            },
          },
        },
        onboardingCategories: [],
      },
      include: {
        workspaces: { select: {workspaceId: true}}
      }
    });

    // Handle invitations if they exist
    if (invitations.length > 0 || workspaceInvitations.length > 0) {
      // Process invitations here if needed
      // await convertInvitationsToCollaborations(p, {id: createdUser.id, email: createdUser.email!}, invitations);
    }

    return {
      id: createdUser.id,
      email: createdUser.email,
      name: createdUser.name,
      image: createdUser.image,
      emailVerified: createdUser.emailVerified,
    };
  }
})
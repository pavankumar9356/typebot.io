import type { PrismaClient, WorkspaceInvitation } from "@typebot-clone.io/prisma/types";
import type { InvitationWithWorkspaceId } from "./convertInvitationToCollaborations";

export const getNewUserInvitations = async (
  p: PrismaClient,
  email: string
): Promise<{
  invitations: InvitationWithWorkspaceId[];
  workspaceInvitations: WorkspaceInvitation[];
}> => {
  const [invitations, workspaceInvitations] = await p.$transaction([
    p.invitation.findMany({
      where: {email},
      include: {typebot: {select: { workspaceId: true}}}
    }),
    p.workspaceInvitation.findMany({
      where: {email},
    })
  ]);
  return {invitations, workspaceInvitations};
}
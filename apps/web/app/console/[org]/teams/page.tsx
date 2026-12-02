import { notFound, redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { Topbar } from "@/components/dashboard/topbar";
import { TeamsView } from "./teams-view";
import { trpc, getQueryClient } from "@/trpc/server";

export const metadata = { title: "Teams · Clarity" };

export default async function TeamsPage({
  params,
}: {
  params: Promise<{ org: string }>;
}) {
  const { org: orgSlug } = await params;
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const qc = getQueryClient();

  const membership = await qc.fetchQuery(
    trpc.org.membership.queryOptions({ orgSlug }),
  );
  if (!membership) notFound();

  const org = await qc.fetchQuery(
    trpc.org.bySlug.queryOptions({ slug: orgSlug }),
  );
  if (!org) notFound();

  return (
    <div className="flex flex-col">
      <Topbar title="Teams" />
      <TeamsView
        org={org}
        myMembership={{
          id: membership.id,
          role: membership.role,
          userId: session.user.id,
        }}
        currentUserId={session.user.id}
      />
    </div>
  );
}

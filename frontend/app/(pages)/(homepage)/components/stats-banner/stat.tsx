"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAgentStatsAction } from "@/app/(pages)/(homepage)/actions/actions";
import { useDataStore } from "@/store/data-store";
import StatCard from "./stat-card";
import StatSkeleton from "./stats-skeleton";
import { QueryError } from "@/components/shared/query-error";
import type { Stats } from "@/types";
import getCurrentUser from "@/lib/get-current-user";

export default function Stat({ defaultData }: { defaultData: Stats[] }) {
  const storeData = useDataStore((state) => state.data);
  const [agentId, setAgentId] = useState<string | null>(null);

  useEffect(() => {
    const findAgentId = async () => {
      const agent = storeData.find((item) => item.agent)?.agent;
      if (agent) {
        setAgentId(agent.id);
      } else {
        const currentUser = await getCurrentUser();
        setAgentId(currentUser.id);
      }
    };
    findAgentId();
  }, [storeData]);

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["stats", agentId],
    queryFn: async () => {
      if (!agentId) return defaultData;
      const { formatted } = await getAgentStatsAction(agentId);
      return formatted;
    },
    initialData: defaultData,
    enabled: !!agentId,
    retry: 2,
    retryDelay: 1000,
  });

  if (error) {
    return <QueryError error={error as Error} reset={() => refetch()} title="Failed to load statistics" />;
  }

  const stats = data ?? defaultData;

  return (
    <>
      {isFetching
        ? Array.from({ length: stats.length || 4 }).map((_, idx) => <StatSkeleton key={idx} />)
        : stats.map((stat, idx) => (
          <StatCard idx={idx} data={stat as Stats} key={idx} />
        ))}
    </>
  );
}

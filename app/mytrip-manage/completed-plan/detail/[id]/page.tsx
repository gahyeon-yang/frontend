"use client";

import MyPlanDetailCompleted from "@/components/MyPlans/MyPlanDetailCompleted";
import { useQuery } from "@tanstack/react-query";
import planService from "@/services/planService";
import Image from "next/image";
import loading from "/assets/icon_loading.gif";
import withAuthAccess from "@/stores/withAuthAccess";

export function CompletedPlanDetail({ params }: { params: { id: string } }) {
  const { id } = params;

  const { data: planDetail } = useQuery({
    queryKey: ["planDetail", id],
    queryFn: () => planService.getPlanDetail(id as string),
    enabled: !!id,
  });

  if (!planDetail) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Image src={loading} alt="로딩 중" />
      </div>
    );
  }

  return (
    <>
      <MyPlanDetailCompleted planDetail={planDetail} />
    </>
  );
}

export default withAuthAccess(CompletedPlanDetail, "DREAMER");

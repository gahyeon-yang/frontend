"use client";

import ProfileEditMaker from "@/features/ProfileEditMaker";
import withAuthAccess from "@/stores/withAuthAccess";

export function ProfileEditMakerPage({ params }: { params: { id: string } }) {
  const { id } = params;

  return <ProfileEditMaker makerId={id as string} />;
}

export default withAuthAccess(ProfileEditMakerPage, "MAKER");

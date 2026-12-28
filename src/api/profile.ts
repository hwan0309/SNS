import supabase from "@/lib/supabase";
import { getRandomNickname } from "@/lib/utils";
import { deleteImagesInPath } from "./image";

export async function fetchProfile(userId: string) {
  const { data, error } = await supabase
    .from("profile")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) throw error;
  return data;
}

export async function createProfile(userId: string) {
  const { data, error } = await supabase
    .from("profile")
    .insert({
      id: userId,
      nickname: getRandomNickname(),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateProfile({
  useId,
  nickname,
  bio,
  avatarImageFile,
}: {
  useId: string;
  nickname?: string;
  bio?: string;
  avatarImageFile?: File;
}) {
  // 기존 아바타 이미지 삭제
  if (avatarImageFile) {
    await deleteImagesInPath(`$(userId}/avatar)`);
  }

  // 새로운 아바타 이미지 업로드

  // 프로필 테이블
}

import { apiJson, getCurrentUser, getSid } from "@/lib/server";

export async function GET(request: Request) {
  const user = await getCurrentUser(request);
  const { sid, isNew } = await getSid(request);
  return apiJson({ user }, 200, sid, isNew);
}

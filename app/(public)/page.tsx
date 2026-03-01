// "/" is handled by app/page.tsx — this group page avoids duplicate route conflict
import { redirect } from "next/navigation";
export default function PublicRootRedirect() {
  redirect("/");
}

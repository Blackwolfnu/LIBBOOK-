import SiteHeader from "@/components/SiteHeader";
import { getCurrentUser } from "@/lib/auth";

export default async function Header() {
  const user = await getCurrentUser();
  const displayName = user?.fullName || user?.email.split("@")[0];

  return (
    <SiteHeader
      signedIn={Boolean(user)}
      displayName={displayName}
      email={user?.email}
    />
  );
}

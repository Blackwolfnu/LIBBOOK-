import Hero from "@/components/Hero";
import HomeApp from "@/components/HomeApp";
import { getCurrentUser } from "@/lib/auth";

export default async function Home() {
  const user = await getCurrentUser();

  return (
    <>
      <Hero />
      <HomeApp signedIn={Boolean(user)} />
    </>
  );
}

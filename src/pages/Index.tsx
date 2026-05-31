import Layout from "@/components/Layout";
import { useAuth } from "@/hooks/useAuth";
import GuestLanding from "@/components/landing/GuestLanding";
import MemberLanding from "@/components/landing/MemberLanding";

const Index = () => {
  const { isLoggedIn } = useAuth();

  return (
    <Layout>
      {isLoggedIn ? <MemberLanding /> : <GuestLanding />}
    </Layout>
  );
};

export default Index;

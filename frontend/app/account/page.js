import AccountPage from "@/components/AccountPage";
import RequireAuth from "@/components/RequireAuth";

export const metadata = { title: "My account" };

export default function Page() {
  return (
    <RequireAuth>
      <AccountPage />
    </RequireAuth>
  );
}

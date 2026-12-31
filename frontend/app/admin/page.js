import AdminPage from "@/components/AdminPage";
import RequireAuth from "@/components/RequireAuth";

export const metadata = { title: "Admin" };

export default function Page() {
  return (
    <RequireAuth>
      <AdminPage />
    </RequireAuth>
  );
}

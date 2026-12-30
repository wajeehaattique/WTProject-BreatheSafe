import CheckAir from "@/components/CheckAir";
import RequireAuth from "@/components/RequireAuth";

export const metadata = { title: "Check the air" };

export default function Page() {
  return (
    <RequireAuth>
      <CheckAir />
    </RequireAuth>
  );
}

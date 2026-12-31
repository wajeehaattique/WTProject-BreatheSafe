import mockCities from "@/lib/mockCities.json";

// Sample API, used until BACKEND_URL points to the real backend.
export async function GET() {
  return Response.json(mockCities);
}

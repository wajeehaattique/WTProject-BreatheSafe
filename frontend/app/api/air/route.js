import mockAir from "@/lib/mockAir.json";

const PERSONS = ["adult", "child", "elderly", "pregnant", "asthma", "heart"];
const ACTIVITIES = ["walk", "exercise", "school", "outdoor_work", "sports"];

function errorResponse(status, code, message) {
  return Response.json({ error: { code, message } }, { status });
}

// Sample API, used until BACKEND_URL points to the real backend.
export async function GET(request) {
  const params = new URL(request.url).searchParams;
  const city = (params.get("city") || "").trim();

  if (!city) {
    return errorResponse(400, "invalid_input", "Please enter a city.");
  }
  if (!PERSONS.includes(params.get("person"))) {
    return errorResponse(400, "invalid_input", "Please choose who it is for.");
  }
  if (!ACTIVITIES.includes(params.get("activity"))) {
    return errorResponse(400, "invalid_input", "Please choose an activity.");
  }

  // The sample file only has Lahore. Never show its numbers for another city.
  if (city.toLowerCase() !== mockAir.city.toLowerCase()) {
    return errorResponse(
      404,
      "city_not_found",
      "We couldn't find that city. The sample data only has Lahore."
    );
  }

  return Response.json(mockAir);
}

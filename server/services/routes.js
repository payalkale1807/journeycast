const GOOGLE_ROUTES_URL =
  "https://routes.googleapis.com/directions/v2:computeRoutes";

export async function calculateRoute({
  origin,
  destination,
}) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    throw new Error("GOOGLE_MAPS_API_KEY is not configured");
  }

  const response = await fetch(GOOGLE_ROUTES_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask":
        "routes.duration,routes.distanceMeters,routes.polyline.encodedPolyline",
    },
    body: JSON.stringify({
      origin: {
        location: {
          latLng: {
            latitude: origin.latitude,
            longitude: origin.longitude,
          },
        },
      },
      destination: {
        address: destination,
      },
      travelMode: "DRIVE",
      routingPreference: "TRAFFIC_AWARE",
      computeAlternativeRoutes: false,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("Google Routes API error:", data);
    throw new Error(
      data.error?.message || "Failed to calculate route"
    );
  }

  const route = data.routes?.[0];

  if (!route) {
    throw new Error("No route found");
  }

  const durationSeconds = parseDuration(route.duration);

  return {
    distanceKm: Math.round((route.distanceMeters / 1000) * 10) / 10,
    durationMin: Math.ceil(durationSeconds / 60),
    durationSeconds,
    polyline: route.polyline?.encodedPolyline || null,
  };
}

function parseDuration(duration) {
  if (!duration) {
    throw new Error("Google did not return a route duration");
  }

  // Google returns durations such as "3600s" or "3600.500s"
  return Number.parseFloat(duration.replace("s", ""));
}
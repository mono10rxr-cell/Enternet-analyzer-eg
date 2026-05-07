import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Get client IP from headers
    const forwarded = request.headers.get("x-forwarded-for");
    const realIp = request.headers.get("x-real-ip");
    const clientIp = forwarded?.split(",")[0] || realIp || "Unknown";

    // Fetch public IP info from external API
    const ipResponse = await fetch("https://ipapi.co/json/", {
      next: { revalidate: 60 },
    });
    const ipData = await ipResponse.json();

    return NextResponse.json({
      publicIp: ipData.ip || clientIp,
      city: ipData.city || "Unknown",
      region: ipData.region || "Unknown",
      country: ipData.country_name || "Unknown",
      countryCode: ipData.country_code || "XX",
      isp: ipData.org || "Unknown",
      timezone: ipData.timezone || "Unknown",
      latitude: ipData.latitude || 0,
      longitude: ipData.longitude || 0,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch network info" },
      { status: 500 }
    );
  }
}

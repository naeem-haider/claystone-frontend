export async function POST() {
	return Response.json({ revalidated: false, message: "Revalidation endpoint is not configured." });
}

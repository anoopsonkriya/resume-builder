import { verifyToken } from "@/lib/jwt";
import { cookies } from "next/headers";

export async function getCurrentUser() {
    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;
    if (!token) throw new Error("No token found in cookies");

    const decode = verifyToken(token);
    if (!decode) throw new Error("Invalid token");

    return decode.userId;
}

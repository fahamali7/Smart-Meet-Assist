import { StreamClient } from "@stream-io/node-sdk";
import {jwtDecode} from "jwt-decode";

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;

export async function POST(request) {
    try {
        const { userId } = await request.json();     

            if (!userId) {
            return Response.json({
                error: "userId is required",
                status: 400
            }, { status: 400 });
            }
        
        if(!apiKey || !apiSecret){
            return Response.json({
                error: "Missing API key or secret",
            }, { status: 404 });
        }

        const serverClient = new StreamClient(apiKey, apiSecret);

        const newUser = {
            id: userId,
            role: "user",
            name: userId,
        };

        await serverClient.upsertUsers([newUser]);
        const now = Math.floor(Date.now() / 1000);

        const validity = 24 * 60 * 60; // 24 hours in seconds
        // const token = serverClient.generateUserToken({
        //     user_id: userId,
        //     validity_in_seconds: validity,
        // });
        const token = serverClient.generateUserToken({
            user_id:userId,
            validity_in_seconds: validity,
            iat: now - 60,
        
        });

        // Debug: Decode and log token claims
        try {
            const decoded = jwtDecode(token);
            const currentTime = Math.floor(Date.now() / 1000);
            console.log("Token iat:", decoded.iat);
            console.log("Current time:", currentTime);
            console.log("Difference:", decoded.iat - currentTime, "seconds");
        } catch (e) {
            console.log("Could not decode token:", e.message);
        }

        return Response.json({token});
    } catch (error) {
        console.error("Error generating token:", error);

        return Response.json({
            error: "Internal Server Error",
            status: 500,
        });
    }
}
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const[username, setUsername] = useState("");
  const router = useRouter();

  const handleJoin = ()=>{
    const name = username.trim() === " " ? "Anonymous" : username.trim();
    const meetId = process.env.NEXT_PUBLIC_CALL_ID;

    router.push(`/meeting/${meetId}?name=${encodeURIComponent(name)}`);

  };
  

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="p-8 bg-gray-800/60 rounded-2xl border border-gray-700 w-80 shadow-2xl">
        <h2 className="text-xl font-semibold mb-4 text-center" > 
          Enter your name
        </h2>
        <input className=" px-4 py-2 w-full rounded-lg border bg-gray-700/80 border-gray-600 text-white"
        placeholder="Ex. Faham Ali"
        value={username}
        onChange={(e)=> setUsername(e.target.value)}
        />
        <button
        onClick={handleJoin}
        
        className="mt-5 w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium text-white" >
          Join Meeting
        </button>
        
      </div>
    </div>
  );
}

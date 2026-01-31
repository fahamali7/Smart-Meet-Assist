"use client";

import StreamProvider from '@/app/components/stream-provider';
import { StreamTheme } from '@stream-io/video-react-sdk';
import axios from 'axios';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import  { useEffect, useState } from 'react'
import MeetingRoom from '@/app/components/meeting-room';
const MeetingPage = () => {

  const searchParams = useSearchParams(); // for username
  const params = useParams(); // for meeting id
  const router = useRouter();

  const callId = params.id;
  const name = searchParams.get('name') || "Anonymous";

  const[token, setToken] = useState(null);
  const[user, setUser] = useState(null);
  const[error, setError] = useState(null);

  useEffect(()=>{
    setUser({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
    });
  }, [name]);

  useEffect(()=>{
    if(!user) return;

    // axios.post('/api/token', 
    //   { userId: user.id },
    //   {headers: {"Content-Type": "application/json"},}
    // ).then((res)=>{
    //   if(res.data.token) {
    //     // Add 2-second delay to account for clock skew with Stream servers
    //     // setTimeout(() => {
    //       setToken(res.data.token);
    //     // }, 2000);
    //   }
    //   else setError("No Token returned");   
    // })
    // .catch((err) => setError(err.message));

    fetch('/api/token', {
      method: 'POST',
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({userId: user.id}),
    })
      .then((res) =>res.json())
      .then((data)=>{
      if(data.token) setToken(data.token);
      else setError("No Token returned");
    })
      .catch((err) => setError(err.message));

  },[user]);

  if(error){
    return(
      <div className='flex items-center justify-center min-h-screen bg-gray-900 text-white'>
        <div className='p-6 bg-red-900/20 border border-red-500 rounded-lg'>
          <p className='text-red-500 font-bold text-lg mb-2'>Error</p>
          <p>{error}</p>
          <button
          onClick={()=>router.push("/")}
          className='mt-4 py-2 px-4 bg-red-500 hover:bg-red-600'
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  if(!token || !user){
    return(
      <div className='flex items-center justify-center min-h-screen bg-gray-900 text-white'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 mx-auto'> </div>
          <p className='mt-4 text-lg'>Connecting...</p>
        </div>
      </div>
    );
  }

  const handleLeave =() =>{
    router.push("/");
  };


  return (
    <StreamProvider user={user} token={token}> 
      <StreamTheme>
        <MeetingRoom callId={callId} onLeave={handleLeave} userId={user.id} />
      </StreamTheme>
    </StreamProvider>
  )
};

export default MeetingPage
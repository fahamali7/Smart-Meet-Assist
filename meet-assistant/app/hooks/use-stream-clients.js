import {  StreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react";
import { StreamChat } from "stream-chat";

export function useStreamClients({apiKey, user, token}) {
    const [videoClient, setVideoClient] = useState(null);
    const [chatClient, setChatClient] = useState(null);

    useEffect(()=>{
        if(!apiKey || !user || !token) return;

         let isMounted = true;
         let video;
         let chat;

        const initClients = async () => {
            try {
               const tokenProvider = async () => token;
               
                video = new StreamVideoClient({
                apiKey,
                user,
                tokenProvider,
               });

                chat = StreamChat.getInstance(apiKey);
                await chat.connectUser(user, token);

               if(isMounted){
                setVideoClient(video);
                setChatClient(chat);
               }
                
            } catch (error) {
                console.error("Error initializing Stream clients:", error);
            }
            

        };
        initClients();

        return()=>{
            isMounted = false;


            if(video){
                video.disconnectUser().catch(console.error);
            }
            if(chat){
                chat.disconnectUser().catch(console.error);
            }
        };
    }, [apiKey, user?.id, token]);

    return {videoClient, chatClient};

}
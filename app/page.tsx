"use client";

import { apiClient } from "@/lib/api-client";
import { IVideo } from "@/models/Video";
import { useEffect, useState } from "react";
import VideoComponent from "./components/VideoComponent";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [videos, setVideos] = useState<IVideo[] | null>(null);
  const { status } = useSession();
  const router = useRouter();
  useEffect(() => {
    async function fetchVideos() {
      if (status === "unauthenticated") {
        router.push("/login");
        return;
      }
      try {
        const videosArr = (await apiClient.getVideos()) as IVideo[];
        setVideos(videosArr);
      } catch (error) {
        console.error(error);
      }
    }
    fetchVideos();
  }, [status]);
  return (
    <>
      <div className="px-4 md:px-10 lg:px-24 mt-22">
        <h1 className="text-2xl font-bold mb-6">Video with AI</h1>
        <div>
          {videos && videos.length > 0 ? (
            <>
              <div className="grid gap-6 grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
                {videos.map((video) => (
                  <VideoComponent key={video._id + ""} data={video} />
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="text-center mt-6 font-semibold text-2xl">
                Do not have any video found!
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

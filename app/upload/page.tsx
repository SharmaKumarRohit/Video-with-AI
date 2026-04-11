"use client";

import { useEffect, useState } from "react";
import FileUpload from "../components/FileUpload";
import { apiClient } from "@/lib/api-client";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

function page() {
  const router = useRouter();
  const { status } = useSession();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const videoData = await apiClient.createVideo({
        title,
        description,
        videoUrl,
        thumbnailUrl: `${videoUrl}?tr=so-1`,
      });
      router.push("/");
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status]);
  return (
    <div className="min-h-dvh flex justify-center items-center">
      <div className="max-w-sm w-full p-6 rounded-lg border border-white/50">
        <h1 className="text-2xl font-bold mb-8">Upload New Reel</h1>
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <input
            type="text"
            id="title"
            placeholder="Video title"
            className="py-3 outline-none border-b border-white/50 flex-1 text-sm"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            id="description"
            placeholder="Video description"
            className="py-3 outline-none border-b border-white/50 flex-1 text-sm"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <FileUpload
            fileType="video"
            onSuccess={(res) => {
              setVideoUrl(res.url);
              setProgress(0);
            }}
            onProgress={(res) => setProgress(res)}
          />
          {progress > 0 && (
            <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden">
              <div
                className="h-full bg-white/50"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          )}
          <button
            type="submit"
            disabled={progress > 0 || isLoading}
            className="px-8 py-2.5 bg-white text-black rounded-md tracking-widest uppercase text-sm mt-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isLoading ? "Processing..." : "Upload"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default page;

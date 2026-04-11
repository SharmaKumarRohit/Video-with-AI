import { IVideo } from "@/models/Video";
import { Video } from "@imagekit/next";

function VideoComponent({ data }: { data: IVideo }) {
  return (
    <div className="rounded-2xl shadow-lg overflow-hidden border bg-white">
      <div className="w-full h-[250px] bg-black">
        <Video
          urlEndpoint={process.env.NEXT_PUBLIC_URL_ENDPOINT}
          src={data.videoUrl}
          controls={data.controls}
          className="h-full w-full"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {data.title}
        </h2>
        <p className="text-sm text-gray-600 mt-1 line-clamp-3">
          {data.description}
        </p>
      </div>
    </div>
  );
}

export default VideoComponent;

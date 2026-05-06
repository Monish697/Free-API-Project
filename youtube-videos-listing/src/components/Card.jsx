export default function Card({ video }) {
    const thumbnail = video.snippet.thumbnails.high.url;
    const youtubeUrl = `https://www.youtube.com/watch?v=${video.id}`;

    return (
        <div className="bg-gray-800 border border-gray-700 rounded p-6 hover:shadow-lg transform hover:-translate-y-1 transition">
            <div className="flex flex-col gap-6">
                <div className="w-full aspect-video rounded-lg bg-gray-700 overflow-hidden">
                    <img
                        src={thumbnail}
                        alt={video.snippet.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-lg font-semibold leading-6">
                        {video.snippet.title}
                    </h2>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">
                        {video.snippet.channelTitle}
                    </p>
                    <p className="text-sm text-gray-200 leading-6 line-clamp-4">
                        {video.snippet.description}
                    </p>
                    <a
                        href={youtubeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-gray-300 hover:text-white hover:underline w-fit"
                    >
                        Watch on YouTube
                    </a>
                </div>

                <div className="grid grid-cols-3 gap-4 text-xs text-gray-300">
                    <div className="rounded border border-gray-700 px-3 py-2">
                        Views: {video.statistics.viewCount}
                    </div>
                    <div className="rounded border border-gray-700 px-3 py-2">
                        Likes: {video.statistics.likeCount}
                    </div>
                    <div className="rounded border border-gray-700 px-3 py-2">
                        Comments: {video.statistics.commentCount}
                    </div>
                </div>
            </div>
        </div>
    );
}

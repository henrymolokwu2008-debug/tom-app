import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";

interface PostPreviewProps {
  content: string;
  platforms: string[];
  mediaUrl?: string;
}

export default function PostPreview({
  content,
  platforms,
  mediaUrl,
}: PostPreviewProps) {
  if (platforms.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
        <div className="size-12 rounded-full bg-slate-50 flex items-center justify-center mb-4 text-slate-300 font-serif text-xl italic font-bold">
          P
        </div>
        <p className="text-slate-400 text-sm max-w-[200px]">
          Select a platform to see how your post will look live.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider px-1">
        Live Preview
      </h3>

      <div className="space-y-8">
        {platforms.includes("linkedin") && (
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm max-w-[400px] mx-auto overflow-hidden">
            <div className="p-3 flex items-center gap-2">
              <div className="size-10 bg-slate-100 rounded-sm flex items-center justify-center font-bold text-slate-400">
                G
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 leading-none mb-1">
                  Greatstack
                </div>
                <div className="text-[10px] text-slate-500 leading-none">
                  Social Media Automation • Just now
                </div>
              </div>
            </div>
            {mediaUrl && (
              <div className="px-3 pb-3">
                <img
                  src={mediaUrl}
                  alt="Preview"
                  className="rounded border border-slate-100 w-full h-48 object-cover"
                />
              </div>
            )}
            <div className="px-3 pb-4 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed min-h-[60px]">
              {content || "LinkedIn post content preview..."}
            </div>
            <div className="border-t border-slate-100 p-1 flex justify-between">
              {["Like", "Comment", "Repost", "Send"].map((action) => (
                <button
                  key={action}
                  className="px-2 py-1.5 text-[11px] font-semibold text-slate-500 hover:bg-slate-50 rounded transition-colors"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}

        {platforms.includes("instagram") && (
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm max-w-[400px] mx-auto overflow-hidden">
            <div className="p-3 flex items-center justify-between border-b border-slate-50">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-full bg-slate-200 border border-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
                  G
                </div>
                <span className="text-xs font-semibold text-slate-900">
                  greatstack
                </span>
              </div>
              <MoreHorizontal className="size-4 text-slate-400" />
            </div>
            {mediaUrl ? (
              <img
                src={mediaUrl}
                alt="Preview"
                className="aspect-square w-full object-cover border-b border-slate-50"
              />
            ) : (
              <div className="aspect-square bg-slate-50 flex items-center justify-center text-slate-300 border-b border-slate-50">
                <span className="text-xs uppercase tracking-widest font-medium">
                  Post Image Preview
                </span>
              </div>
            )}
            <div className="p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <Heart className="size-5 text-slate-700" />
                  <MessageCircle className="size-5 text-slate-700" />
                  <Send className="size-5 text-slate-700" />
                </div>
                <Bookmark className="size-5 text-slate-700" />
              </div>
              <div className="text-[13px] text-slate-800 leading-snug">
                <span className="font-semibold mr-1.5">greatstack</span>
                <span className="whitespace-pre-wrap">
                  {content || "Instagram caption preview..."}
                </span>
              </div>
            </div>
          </div>
        )}

        {platforms.includes("twitter") && (
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm max-w-[400px] mx-auto overflow-hidden">
            <div className="p-3 flex items-start gap-3">
              <div className="size-10 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-xs shrink-0">
                G
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold text-slate-900 truncate">
                    Greatstack
                  </span>
                  <span className="text-xs text-slate-500">
                    @greatstack · now
                  </span>
                </div>
                <div className="mt-1 text-sm text-slate-800 whitespace-pre-wrap leading-normal">
                  {content || "What's happening?"}
                </div>
                {mediaUrl && (
                  <div className="mt-3 rounded-2xl border border-slate-100 overflow-hidden">
                    <img
                      src={mediaUrl}
                      alt="Twitter Preview"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                )}
                <div className="mt-3 flex justify-between text-slate-500 max-w-xs">
                  {[MessageCircle, Send, Heart, Bookmark].map((Icon, i) => (
                    <Icon
                      key={i}
                      className="size-4 hover:text-red-500 cursor-pointer transition-colors"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {platforms.includes("facebook") && (
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm max-w-[400px] mx-auto overflow-hidden">
            <div className="p-3 flex items-center gap-2">
              <div className="size-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shrink-0">
                G
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">
                  Greatstack
                </div>
                <div className="text-[10px] text-slate-500 font-medium">
                  Just now · 🌎
                </div>
              </div>
            </div>
            <div className="px-3 pb-3 text-sm text-slate-800 whitespace-pre-wrap">
              {content || "What's on your mind?"}
            </div>
            {mediaUrl && (
              <img
                src={mediaUrl}
                alt="FB Preview"
                className="w-full h-56 object-cover"
              />
            )}
            <div className="px-4 py-2 border-t border-slate-100 flex justify-between">
              {["Like", "Comment", "Share"].map((label) => (
                <button
                  key={label}
                  className="flex-1 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-50 rounded transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

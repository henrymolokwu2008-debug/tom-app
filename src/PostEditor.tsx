import React, { useState } from "react";
import { PLATFORMS, dummyGenerationData } from "./assets/assets";
import type { Post } from "./assets/assets"; // type-only import
import { useApp } from "./AppContextimport { Wand2, Calendar, Send, Loader2 } from "lucide-react";
import {
  PenLine,
  LayoutPanelLeft,
  Image as ImageIcon,
  Check,
  Upload,
  FileText,
  X,
} from "lucide-react";
import PostPreview from "./PostPreview";

export default function PostEditor() {
  const { addPost, decrementCredits } = useApp();

  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [prompt, setPrompt] = useState("");
  const [content, setContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [scheduledDate, setScheduledDate] = useState("");
  const [activeTab, setActiveTab] = useState<"write" | "media" | "bulk">(
    "write",
  );
  const [selectedImage, setSelectedImage] = useState<string | undefined>();
  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [bulkCount, setBulkCount] = useState(0);

  const togglePlatform = (id: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const isCSV =
      file && (file.type === "text/csv" || file.name.endsWith(".csv"));

    if (isCSV) {
      setUploadingFile(true);
      // Mock parsing delay
      setTimeout(() => {
        setUploadedFile(file);
        // Generate a mock count of posts found in the file
        setBulkCount(Math.floor(Math.random() * 20) + 5);
        setUploadingFile(false);
      }, 1500);
    }
  };

  const handleGenerateAI = async () => {
    if (!prompt) return;
    setIsGenerating(true);

    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) throw new Error("Failed to generate content");

      const data = await response.json();
      setContent(data.text);
      decrementCredits(5); // AI generation costs credits
    } catch (error) {
      console.error("AI Generation Error:", error);
      alert("Something went wrong while generating content. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSchedule = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e) e.preventDefault();

    if (activeTab === "bulk") {
      // Simulate bulk processing
      for (let i = 0; i < bulkCount; i++) {
        addPost({
          _id: Math.random().toString(36).substring(2, 11),
          user: "69fd96aea59dd584d3587a1d",
          content: `Bulk Post #${i + 1} from ${uploadedFile?.name || "CSV"}`,
          platforms: selectedPlatforms,
          scheduledFor: scheduledDate || new Date().toISOString(),
          status: "scheduled",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }

      decrementCredits(bulkCount);
      alert(
        `Successfully imported ${bulkCount} posts for ${selectedPlatforms.join(", ")}`,
      );

      // Reset bulk state
      setUploadedFile(null);
      setBulkCount(0);
      setSelectedPlatforms([]);
      setScheduledDate("");
    } else {
      const newPost: Post = {
        _id: Math.random().toString(36).substring(2, 11),
        user: "69fd96aea59dd584d3587a1d",
        content,
        platforms: selectedPlatforms,
        mediaUrl: selectedImage,
        mediaType: selectedImage ? "image" : undefined,
        scheduledFor: scheduledDate,
        status: "scheduled",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      addPost(newPost);
      alert("Post added to your schedule!");

      // Reset local state
      setContent("");
      setPrompt("");
      setSelectedImage(undefined);
      setScheduledDate("");
      setSelectedPlatforms([]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Select Platforms
        </h2>
        <div className="flex gap-4">
          {PLATFORMS.map((platform) => {
            const Icon = platform.icon;
            const isSelected = selectedPlatforms.includes(platform.id);
            return (
              <button
                key={platform.id}
                onClick={() => togglePlatform(platform.id)}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
                  isSelected
                    ? "border-red-500 bg-red-50 text-red-600 shadow-sm"
                    : "border-slate-100 hover:border-slate-200 text-slate-400"
                }`}
              >
                <Icon className="size-6" />
                <span className="text-xs font-medium">{platform.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Editor Side */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tab Navigation */}
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab("write")}
              className={`px-6 py-3 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === "write"
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-slate-500 hover:text-slate-700"
              }`}
            >
              <PenLine className="size-4" />
              Write Content
            </button>
            <button
              onClick={() => setActiveTab("media")}
              className={`px-6 py-3 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === "media"
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-slate-500 hover:text-slate-700"
              }`}
            >
              <LayoutPanelLeft className="size-4" />
              Media Gallery
            </button>
            <button
              onClick={() => setActiveTab("bulk")}
              className={`px-6 py-3 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === "bulk"
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-slate-500 hover:text-slate-700"
              }`}
            >
              <Upload className="size-4" />
              Bulk Upload
            </button>
          </div>

          {activeTab === "write" ? (
            <>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  AI Content Prompt
                </label>
                <div className="relative">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe what you want to post about..."
                    className="w-full h-24 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none text-sm resize-none"
                  />
                  <button
                    onClick={handleGenerateAI}
                    disabled={isGenerating || !prompt}
                    className="absolute bottom-3 right-3 bg-red-500 text-white px-4 py-1.5 rounded-full text-xs font-medium flex items-center gap-2 hover:bg-red-600 disabled:opacity-50 transition-colors"
                  >
                    {isGenerating ? (
                      <Loader2 className="size-3 animate-spin" />
                    ) : (
                      <Wand2 className="size-3" />
                    )}
                    {isGenerating ? "Generating..." : "Generate with AI"}
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Post Content
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Your post content will appear here..."
                  className="w-full h-48 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none text-sm resize-none"
                />

                {selectedImage && (
                  <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedImage}
                        className="size-10 rounded-lg object-cover border border-white shadow-sm"
                        alt="Selected attachment"
                      />
                      <div>
                        <div className="text-xs font-semibold text-slate-900">
                          Media Attached
                        </div>
                        <div className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">
                          Image Attachment
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedImage(undefined)}
                      className="p-1.5 hover:bg-white rounded-lg text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : activeTab === "media" ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-sm font-medium text-slate-900 mb-4">
                Select from Generated Media
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {dummyGenerationData
                  .filter((g) => g.mediaUrl)
                  .map((gen) => (
                    <div
                      key={gen._id}
                      className={`relative rounded-xl overflow-hidden cursor-pointer border-4 transition-all aspect-square ${
                        selectedImage === gen.mediaUrl
                          ? "border-red-500"
                          : "border-transparent"
                      }`}
                      onClick={() =>
                        setSelectedImage(
                          selectedImage === gen.mediaUrl
                            ? undefined
                            : gen.mediaUrl,
                        )
                      }
                    >
                      <img
                        src={gen.mediaUrl}
                        className="w-full h-full object-cover"
                      />
                      {selectedImage === gen.mediaUrl && (
                        <div className="absolute inset-0 bg-red-500/20 flex items-center justify-center">
                          <div className="bg-red-500 text-white rounded-full p-1">
                            <Check className="size-4" />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 shadow-sm text-center">
              {!uploadedFile ? (
                <div className="max-w-md mx-auto">
                  <div className="size-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    {uploadingFile ? (
                      <Loader2 className="size-8 text-red-500 animate-spin" />
                    ) : (
                      <FileText className="size-8 text-red-500" />
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Upload your CSV file
                  </h3>
                  <p className="text-sm text-slate-500 mb-8 leading-relaxed">
                    Bulk schedule posts using a CSV file. Make sure your file
                    includes columns for content, platforms, and date.
                  </p>
                  <label className="inline-flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-xl font-medium cursor-pointer hover:bg-red-600 transition-colors shadow-lg shadow-red-100">
                    <Upload className="size-4" />
                    {uploadingFile ? "Processing..." : "Choose CSV File"}
                    <input
                      type="file"
                      className="hidden"
                      accept=".csv"
                      onChange={handleFileUpload}
                      disabled={uploadingFile}
                    />
                  </label>
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <a
                      href="#"
                      className="text-xs font-medium text-red-500 hover:underline"
                    >
                      Download CSV Template
                    </a>
                  </div>
                </div>
              ) : (
                <div className="max-w-md mx-auto">
                  <div className="flex items-center gap-4 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-left">
                    <div className="size-10 bg-emerald-500 text-white rounded-full flex items-center justify-center shrink-0">
                      <Check className="size-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-emerald-900 truncate">
                        {uploadedFile.name}
                      </div>
                      <div className="text-xs text-emerald-600">
                        Ready to schedule ({bulkCount} posts detected)
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setUploadedFile(null);
                        setBulkCount(0);
                      }}
                      className="p-1 hover:bg-emerald-100 rounded-lg text-emerald-500"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          <div
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-opacity ${activeTab === "bulk" && !uploadedFile ? "opacity-50 pointer-events-none" : ""}`}
          >
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-sm font-medium text-slate-900 mb-4 flex items-center gap-2">
                <Calendar className="size-4 text-red-500" /> Scheduling
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">
                    {activeTab === "bulk"
                      ? "Default Start Time"
                      : "Schedule for"}
                  </label>
                  <input
                    type="datetime-local"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 outline-none text-sm focus:border-red-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-end pb-1">
              <button
                onClick={handleSchedule}
                disabled={
                  (activeTab !== "bulk" && (!content || !scheduledDate)) ||
                  (activeTab === "bulk" && !uploadedFile) ||
                  selectedPlatforms.length === 0
                }
                className="w-full py-4 bg-red-500 text-white rounded-2xl font-semibold shadow-lg shadow-red-200 hover:bg-red-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:shadow-none"
              >
                <Send className="size-4" />
                {activeTab === "bulk"
                  ? "Import & Schedule All"
                  : "Schedule Post"}
              </button>
            </div>
          </div>
        </div>

        {/* Preview Side */}
        <div className="lg:col-span-1">
          <PostPreview
            content={content}
            platforms={selectedPlatforms}
            mediaUrl={selectedImage}
          />
        </div>
      </div>
    </div>
  );
}

"use client";

import { VideoGallery, VideoGalleryGrid, VideoGalleryHeader, type VideoItem } from "../video-gallery";

const items: VideoItem[] = [
  {
    id: "1",
    title: "Cinematic Journey",
    category: "Film",
    duration: "3:24",
    src: "https://www.youtube.com/watch?v=EngW7tLk6R8",
    thumbnail: "https://img.freepik.com/premium-photo/professional-cinema-camera-recording-commercial-studio_237404-9535.jpg",
    description: "A visual story about human emotion, told through patient cinematography.",
    details: { Client: "Independent Film", Year: "2024", Format: "4K" },
  },
  {
    id: "2",
    title: "Brand Vision",
    category: "Commercial",
    duration: "1:05",
    src: "https://www.youtube.com/watch?v=D0UnqGm_miA",
    thumbnail: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=800&h=600&fit=crop",
    description: "A lively commercial that shows the spirit of a modern lifestyle brand.",
    details: { Client: "TechCorp Inc.", Year: "2024", Format: "4K" },
  },
  {
    id: "3",
    title: "Documentary Truth",
    category: "Documentary",
    duration: "12:40",
    src: "https://www.youtube.com/watch?v=u_sIfs7Yom4",
    thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=600&fit=crop",
    description: "Real people and honest stories, filmed up close.",
    details: { Client: "Nature Channel", Year: "2023", Format: "HD" },
  },
  {
    id: "4",
    title: "Musical Harmony",
    category: "Music",
    duration: "4:12",
    src: "https://www.youtube.com/watch?v=rkpzYNB6xks",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
    description: "A music video where the picture follows the rhythm.",
    details: { Client: "Sound Records", Year: "2024", Format: "4K" },
  },
  {
    id: "5",
    title: "Tuscany Wedding Trailer",
    category: "Wedding",
    duration: "2:30",
    src: "https://www.youtube.com/watch?v=EngW7tLk6R8",
    description: "A short trailer of a wedding in the Tuscan hills. This one has no picture, so you see the colour placeholder.",
    details: { Client: "Emma & James", Year: "2022", Format: "HD" },
  },
];

export default function VideoGalleryList() {
  return (
    <VideoGallery>
      <VideoGalleryHeader as="div" title="Latest videos" description="A list with a small picture, good for a sidebar or a news page." />
      <div className="mx-auto max-w-3xl">
        <VideoGalleryGrid items={items} variant="list" searchable />
      </div>
    </VideoGallery>
  );
}

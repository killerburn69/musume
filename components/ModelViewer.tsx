"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect } from "react";
const loadModelViewer = async () => {
  if (typeof window !== "undefined") {
    await import("@google/model-viewer");
  }
};
interface ModelViewProps{
  file:string
}
const ModelViewer = ({file}:ModelViewProps) => {
  useEffect(() => {
    loadModelViewer();
  }, []);
  return (
    <div className="w-full aspect-[16/9] rounded-lg overflow-hidden shadow-lg">
      <model-viewer
        src={file}
        alt="3D model"
        auto-rotate
        camera-controls
        shadow-intensity="1"
        exposure="1"
        ar
        ar-modes="webxr scene-viewer quick-look"
        style={{ width: "100%", height: "100%", backgroundColor: "#f8f8f8" }}
      ></model-viewer>
    </div>
  );
};

export default dynamic(() => Promise.resolve(ModelViewer), { ssr: false });

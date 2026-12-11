"use client";

import { useEffect, useRef, useState } from "react";

const MAX_SIZE = 15 * 1024 * 1024;

export default function DemoMessageTools({ onAdd }: { onAdd: (file: File) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const mountedRef = useRef(true);
  const [recording, setRecording] = useState(false);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    let tooLarge = false;
    Array.from(files).forEach((file) => {
      if (file.size > MAX_SIZE) tooLarge = true;
      else onAdd(file);
    });
    setError(tooLarge ? "Files must be 15 MB or smaller for this demo." : "");
  };

  const toggleRecording = async () => {
    if (recorderRef.current?.state === "recording") {
      recorderRef.current.stop();
      setRecording(false);
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError("Voice recording is not supported in this browser.");
      return;
    }
    setStarting(true);
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mountedRef.current) { stream.getTracks().forEach((track) => track.stop()); return; }
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = (event) => { if (event.data.size) chunksRef.current.push(event.data); };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        if (!mountedRef.current) return;
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        if (blob.size > MAX_SIZE) setError("Voice notes must be 15 MB or smaller for this demo.");
        else if (blob.size) {
          const extension = blob.type.includes("ogg") ? "ogg" : blob.type.includes("mp4") ? "m4a" : "webm";
          onAdd(new File([blob], `voice-note.${extension}`, { type: blob.type }));
        }
        setRecording(false);
      };
      recorder.onerror = () => { stream.getTracks().forEach((track) => track.stop()); if (mountedRef.current) { setRecording(false); setError("Unable to record audio. Please try again."); } };
      recorder.start();
      setRecording(true);
    } catch {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      if (mountedRef.current) setError("Microphone access was denied or unavailable.");
    } finally {
      if (mountedRef.current) setStarting(false);
    }
  };

  return <>
    <input ref={inputRef} type="file" multiple className="sr-only" tabIndex={-1} aria-label="Choose attachments" onChange={(event) => { addFiles(event.currentTarget.files); event.currentTarget.value = ""; }} />
    <button type="button" onClick={() => inputRef.current?.click()} aria-label="Add attachment" title="Add attachment" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 text-slate-200 hover:bg-white/5"><svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m21 11-8.4 8.4a5 5 0 0 1-7.1-7.1l9.2-9.2a3.5 3.5 0 0 1 5 5L10.4 17a2 2 0 1 1-2.8-2.8l8.5-8.5" /></svg></button>
    <button type="button" onClick={toggleRecording} disabled={starting} aria-label={recording ? "Stop recording and add voice note" : "Record voice note"} aria-pressed={recording} title={recording ? "Stop recording" : "Record voice note"} className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${recording ? "border-red-400 bg-red-500/20 text-red-200" : "border-white/15 text-slate-200 hover:bg-white/5"} disabled:opacity-50`}><svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8"/></svg></button>
    {error && <span role="alert" className="basis-full text-xs text-red-200">{error}</span>}
    {recording && <span role="status" className="basis-full text-xs text-red-200">Recording… tap the microphone to stop.</span>}
  </>;
}

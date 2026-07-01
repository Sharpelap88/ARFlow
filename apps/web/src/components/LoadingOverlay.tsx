import { Loader2 } from "lucide-react";

export function LoadingOverlay() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black"
>
      <div className="relative w-20 h-20"
>
        <div className="absolute inset-0 border-2 border-[#00f0ff]/20 rounded-full"
/>
        <div className="absolute inset-0 border-2 border-t-[#00f0ff] rounded-full animate-spin"
/>
        <div className="absolute inset-2 border border-[#00f0ff]/30 rounded-full animate-spin"
 style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
      </div>
      <p className="mt-6 text-[#00f0ff] text-sm xaip-text-glow"
>
        Initializing AR...
      </p>
      <p className="mt-2 text-white/40 text-xs"
>
        Please allow camera access
      </p>
    </div>
  );
}

import './Loading.css';
function Loading() {
  return (
    <div className="flex justify-center items-center gap-3">
      <div className="text-[30px] font-bold text-(--color-navy)">Loading</div>
      <div className="inline-flex items-center gap-2">
        <span className="inline-block h-3 w-3 rounded-full bg-blue-950 animate-[dotWave_0.9s_infinite_ease-in-out] [animation-delay:-0.3s]" />
        <span className="inline-block h-3 w-3 rounded-full bg-blue-800 animate-[dotWave_0.9s_infinite_ease-in-out] [animation-delay:-0.15s]" />
        <span className="inline-block h-3 w-3 rounded-full bg-blue-400 animate-[dotWave_0.9s_infinite_ease-in-out]" />
      </div>
    </div>
  );
}

export default Loading;

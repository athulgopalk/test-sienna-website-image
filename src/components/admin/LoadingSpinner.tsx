export default function LoadingSpinner({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="w-8 h-8 border-2 border-temple-red/20 border-t-temple-red rounded-full animate-spin" />
    </div>
  );
}

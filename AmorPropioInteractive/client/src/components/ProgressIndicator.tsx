interface ProgressIndicatorProps {
  current: number;
  total: number;
}

export function ProgressIndicator({ current, total }: ProgressIndicatorProps) {
  const percentage = (current / (total - 1)) * 100;
  
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-muted-foreground">Progreso del viaje</span>
        <span className="text-sm text-muted-foreground">{current + 1} de {total}</span>
      </div>
      <div className="w-full bg-white/30 dark:bg-gray-800/30 rounded-full h-2 backdrop-blur-sm">
        <div 
          className="bg-gradient-to-r from-pink-500 to-violet-500 h-2 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
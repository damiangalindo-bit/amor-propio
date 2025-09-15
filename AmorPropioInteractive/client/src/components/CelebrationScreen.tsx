import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, RotateCcw, Trophy } from 'lucide-react';

interface CelebrationScreenProps {
  onRestart: () => void;
}

export function CelebrationScreen({ onRestart }: CelebrationScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100 dark:from-yellow-900/30 dark:via-pink-900/30 dark:to-purple-900/30 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating celebration elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          >
            <Sparkles className={`w-4 h-4 text-yellow-400 opacity-70`} />
          </div>
        ))}
      </div>

      <Card className="backdrop-blur-sm bg-white/90 dark:bg-gray-900/90 border-0 shadow-2xl max-w-2xl w-full">
        <CardContent className="p-8 text-center space-y-6">
          <div className="flex justify-center">
            <Trophy className="w-16 h-16 text-yellow-500" />
          </div>
          
          <h1 className="text-4xl font-bold text-foreground">
            ¡Lo lograste!
          </h1>
          
          <div className="space-y-4">
            <p className="text-xl text-muted-foreground leading-relaxed">
              Terminaste el camino del amor propio.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Recuerda: esta práctica nunca termina, está en cada día y en cada decisión.
            </p>
          </div>

          <div className="pt-6">
            <Button 
              onClick={onRestart}
              size="lg"
              className="px-8 py-4 text-lg hover-elevate bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600"
              data-testid="button-restart"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Volver a empezar
            </Button>
          </div>

          <div className="pt-4 text-center">
            <p className="text-sm text-muted-foreground italic">
              "El amor propio es el comienzo de una aventura que dura toda la vida"
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
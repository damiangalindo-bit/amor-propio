import { Card, CardContent } from '@/components/ui/card';
import { Heart } from 'lucide-react';

interface ResponseMessageProps {
  message: string;
}

export function ResponseMessage({ message }: ResponseMessageProps) {
  return (
    <Card className="border-2 border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
      <CardContent className="p-6">
        <div className="flex items-start space-x-3">
          <Heart className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" fill="currentColor" />
          <p className="text-green-800 dark:text-green-200 text-lg leading-relaxed font-medium">
            {message}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
import { Button } from '@/components/ui/button';

interface Choice {
  id: string;
  text: string;
  response: string;
}

interface DecisionChoiceProps {
  choice: Choice;
  onSelect: (choice: Choice) => void;
  disabled?: boolean;
}

export function DecisionChoice({ choice, onSelect, disabled = false }: DecisionChoiceProps) {
  return (
    <Button
      variant="outline"
      size="lg"
      onClick={() => onSelect(choice)}
      disabled={disabled}
      className="w-full p-6 h-auto text-left justify-start hover-elevate transition-all duration-300 text-wrap"
      data-testid={`button-choice-${choice.id.toLowerCase()}`}
    >
      <div className="flex items-start space-x-3 w-full">
        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
          {choice.id}
        </span>
        <span className="text-base leading-relaxed">{choice.text}</span>
      </div>
    </Button>
  );
}
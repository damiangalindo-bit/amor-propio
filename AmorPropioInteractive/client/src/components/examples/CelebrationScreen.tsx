import { CelebrationScreen } from '../CelebrationScreen';

export default function CelebrationScreenExample() {
  const handleRestart = () => {
    console.log('Game restarted');
  };

  return <CelebrationScreen onRestart={handleRestart} />;
}
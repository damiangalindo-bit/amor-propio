import { ProgressIndicator } from '../ProgressIndicator';

export default function ProgressIndicatorExample() {
  return (
    <div className="p-8 space-y-8">
      <ProgressIndicator current={0} total={4} />
      <ProgressIndicator current={2} total={4} />
      <ProgressIndicator current={3} total={4} />
    </div>
  );
}
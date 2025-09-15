import { DecisionChoice } from '../DecisionChoice';

export default function DecisionChoiceExample() {
  const sampleChoice = {
    id: "A",
    text: "Criticarme duramente por el error que cometí",
    response: "Todos cometemos errores, lo importante es aprender. No eres tu error."
  };

  const handleSelect = (choice: any) => {
    console.log('Choice selected:', choice);
  };

  return (
    <div className="p-8 space-y-4">
      <DecisionChoice choice={sampleChoice} onSelect={handleSelect} />
      <DecisionChoice 
        choice={{
          id: "B", 
          text: "Recordar que sigo aprendiendo y creciendo",
          response: "¡Eso! Cada paso te hace más fuerte y sabio."
        }} 
        onSelect={handleSelect} 
      />
    </div>
  );
}
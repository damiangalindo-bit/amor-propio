import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DecisionChoice } from './DecisionChoice';
import { ResponseMessage } from './ResponseMessage';
import { ProgressIndicator } from './ProgressIndicator';
import { CelebrationScreen } from './CelebrationScreen';
import { Heart, Sparkles, Sun, Cloud } from 'lucide-react';

interface Scene {
  id: number;
  title: string;
  description: string;
  choices?: Choice[];
  bgClass: string;
  icon?: React.ReactNode;
}

interface Choice {
  id: string;
  text: string;
  response: string;
}

const gameScenes: Scene[] = [
  {
    id: 0,
    title: "Bienvenid@",
    description: "Hoy emprendes un viaje hacia el amor propio. Cada elección que hagas será un paso para cuidarte. Tómate tu tiempo, este es tu momento.",
    bgClass: "bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30",
    icon: <Heart className="w-8 h-8 text-pink-500" />
  },
  {
    id: 1,
    title: "Momento de reflexión",
    description: "Antes de comenzar, toma una respiración profunda. Inhala... exhala... Estás en un espacio seguro para explorar tus emociones.",
    bgClass: "bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30",
    icon: <Cloud className="w-8 h-8 text-blue-500" />
  },
  {
    id: 2,
    title: "Primera decisión",
    description: "Hoy tuviste un error en el trabajo o en algo importante para ti. Tu mente comienza a reaccionar. ¿Cómo decides responder a tu voz interior?",
    bgClass: "bg-gradient-to-br from-teal-100 to-blue-100 dark:from-teal-900/30 dark:to-blue-900/30",
    choices: [
      {
        id: "A",
        text: "Criticarme duramente y recordar todos mis errores pasados",
        response: "Todos cometemos errores, lo importante es aprender. No eres tu error. Eres una persona valiosa que está creciendo."
      },
      {
        id: "B", 
        text: "Recordar que sigo aprendiendo y que esto es parte del proceso",
        response: "¡Exacto! Cada paso, incluso los tropiezos, te hacen más fuerte y sabio. El crecimiento viene de la compasión contigo mismo."
      },
      {
        id: "C",
        text: "Sentir la frustración pero tratarme con la misma gentileza que trataría a un amigo",
        response: "Hermosa elección. La autocompasión es la base del crecimiento. Te mereces la misma gentileza que das a otros."
      },
      {
        id: "D",
        text: "Buscar la lección en este error y agradecer la oportunidad de crecer",
        response: "Qué perspectiva tan sabia. Cada error es un maestro disfrazado. Tu capacidad de encontrar gratitud es poderosa."
      }
    ]
  },
  {
    id: 3,
    title: "Pausa para sentir",
    description: "Nota cómo se siente tu cuerpo ahora después de esa elección. Las emociones son mensajeros, no enemigos. Permítete sentir sin juzgar.",
    bgClass: "bg-gradient-to-br from-green-100 to-teal-100 dark:from-green-900/30 dark:to-teal-900/30",
    icon: <Heart className="w-8 h-8 text-green-500" />
  },
  {
    id: 4,
    title: "Segunda decisión",
    description: "Es tarde y te sientes realmente cansad@. Tu energía está baja y tienes muchas cosas por hacer. ¿Qué eliges hacer?",
    bgClass: "bg-gradient-to-br from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30",
    choices: [
      {
        id: "A",
        text: "Ignorar mi cansancio y seguir trabajando hasta terminar todo",
        response: "Tu cuerpo te está pidiendo descanso. Cuidarte también significa reconocer tus límites y honrarlos con amor."
      },
      {
        id: "B",
        text: "Darme un momento para respirar y descansar lo que necesito", 
        response: "Hermosa elección. Escuchar tu cuerpo es un acto de amor propio. El descanso es productividad para tu alma."
      },
      {
        id: "C",
        text: "Hacer solo lo esencial y dejar el resto para mañana",
        response: "Qué sabiduría. Priorizar es un acto de amor propio. No todo tiene que hacerse hoy para ser valios@."
      },
      {
        id: "D",
        text: "Preguntarle a mi cuerpo qué necesita y honrar esa respuesta",
        response: "Increíble conexión contigo mism@. Tu cuerpo es tu aliado más sabio. Escucharlo es un superpoder."
      }
    ],
    icon: <Sun className="w-8 h-8 text-yellow-500" />
  },
  {
    id: 5,
    title: "Reconociendo tu valor",
    description: "Piensa en algo hermoso que hiciste esta semana, por pequeño que sea. Puede ser una sonrisa, ayudar a alguien, o simplemente levantarte un día difícil.",
    bgClass: "bg-gradient-to-br from-pink-100 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/30",
    icon: <Sparkles className="w-8 h-8 text-pink-500" />
  },
  {
    id: 6,
    title: "Tercera decisión", 
    description: "Te miras al espejo por la mañana. Es momento de decidir cómo te vas a hablar hoy. ¿Qué palabras eliges para acompañarte?",
    bgClass: "bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30",
    choices: [
      {
        id: "A",
        text: "No soy suficiente y tengo que esforzarme más para valer",
        response: "Detente ahí. Eres más que suficiente, justo como eres en este momento. Tu valor no depende de lo que hagas."
      },
      {
        id: "B",
        text: "Soy valios@ y merezco amor, cuidado y respeto",
        response: "¡Sí! Esta es la verdad. El amor propio comienza con las palabras que eliges para hablarte cada día."
      },
      {
        id: "C",
        text: "Hoy me voy a tratar con paciencia y comprensión",
        response: "Qué regalo te das. La paciencia contigo mism@ es medicina para el alma. Hoy será un día diferente."
      }
    ]
  },
  {
    id: 7,
    title: "Cuarta decisión",
    description: "Un amigo te cancela los planes del fin de semana. Te sientes un poco decepcionad@ y notas que tu mente quiere interpretar el por qué. ¿Cómo respondes?",
    bgClass: "bg-gradient-to-br from-indigo-100 to-blue-100 dark:from-indigo-900/30 dark:to-blue-900/30",
    choices: [
      {
        id: "A",
        text: "Seguramente no le importo lo suficiente, siempre pasa lo mismo",
        response: "Tu mente está creando una historia. Las personas tienen sus propias razones. Tu valor no depende de las acciones de otros."
      },
      {
        id: "B",
        text: "Entiendo que pueden pasar cosas, cuidaré de mí y haré algo que disfrute",
        response: "Qué sabiduría. Puedes sentir la decepción y al mismo tiempo elegir cuidarte. Eso es amor propio en acción."
      },
      {
        id: "C",
        text: "Me permito sentir la decepción sin crear historias sobre por qué pasó",
        response: "Increíble madurez emocional. Sentir sin dramatizar es una habilidad poderosa. Las emociones son válidas, las historias son opcionales."
      },
      {
        id: "D",
        text: "Aprovecho este tiempo inesperado para hacer algo especial por mí",
        response: "¡Qué hermosa perspectiva! Convertir la decepción en oportunidad de autocuidado es puro amor propio en acción."
      }
    ]
  },
  {
    id: 8,
    title: "Abrazo final",
    description: "Antes de terminar, coloca una mano en tu corazón. Siente sus latidos. Este corazón ha estado contigo en cada momento, cuidándote incondicionalmente.",
    bgClass: "bg-gradient-to-br from-rose-100 to-pink-100 dark:from-rose-900/30 dark:to-pink-900/30",
    icon: <Heart className="w-8 h-8 text-rose-500" />
  }
];

export function GameScreen() {
  const [currentScene, setCurrentScene] = useState(0);
  const [showResponse, setShowResponse] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);
  const [gameComplete, setGameComplete] = useState(false);

  const handleChoiceSelect = (choice: Choice) => {
    setSelectedChoice(choice);
    setShowResponse(true);
    
    setTimeout(() => {
      if (currentScene < gameScenes.length - 1) {
        setCurrentScene(currentScene + 1);
        setShowResponse(false);
        setSelectedChoice(null);
      } else {
        setGameComplete(true);
      }
    }, 5500);
  };

  const handleNextScene = () => {
    if (currentScene < gameScenes.length - 1) {
      setCurrentScene(currentScene + 1);
    } else {
      setGameComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentScene(0);
    setShowResponse(false);
    setSelectedChoice(null);
    setGameComplete(false);
  };

  if (gameComplete) {
    return <CelebrationScreen onRestart={handleRestart} />;
  }

  const scene = gameScenes[currentScene];

  return (
    <div className={`min-h-screen transition-all duration-1000 ${scene.bgClass} flex items-center justify-center p-4`}>
      <div className="w-full max-w-2xl">
        <ProgressIndicator current={currentScene} total={gameScenes.length} />
        
        <Card className="backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 border-0 shadow-xl">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              {scene.icon && (
                <div className="flex justify-center">
                  {scene.icon}
                </div>
              )}
              
              <h1 className="text-3xl font-semibold text-foreground">
                {scene.title}
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                {scene.description}
              </p>

              {showResponse && selectedChoice ? (
                <ResponseMessage message={selectedChoice.response} />
              ) : scene.choices ? (
                <div className="space-y-4 mt-8">
                  {scene.choices.map((choice) => (
                    <DecisionChoice
                      key={choice.id}
                      choice={choice}
                      onSelect={handleChoiceSelect}
                      disabled={showResponse}
                    />
                  ))}
                </div>
              ) : (
                <Button 
                  onClick={handleNextScene}
                  size="lg"
                  className="mt-8 px-8 py-4 text-lg hover-elevate"
                  data-testid={currentScene === 0 ? "button-start-journey" : "button-continue"}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  {currentScene === 0 ? "Comenzar el viaje" : "Continuar"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
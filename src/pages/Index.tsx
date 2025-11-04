import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, RotateCcw, Zap, Shield, AlertTriangle, HardHat, Eye, Ear } from 'lucide-react';
import { toast } from 'sonner';

// Datos del quiz basados en el documento PDF
const quizData = [
  {
    question: "¿A partir de qué voltaje se considera peligroso el trabajo con electricidad?",
    options: ["25 voltios", "50 voltios", "100 voltios"],
    correct: 0,
    explanation: "Según la normativa, cualquier trabajo con tensión eléctrica igual o superior a 25 voltios se considera peligroso."
  },
  {
    question: "¿Cuáles son los tres peligros eléctricos principales según la NFPA 70E?",
    options: ["Choque, arco y explosión", "Fuego, humo y calor", "Ruido, vibración y calor"],
    correct: 0,
    explanation: "Los tres peligros principales son: choque eléctrico, relámpago de arco y onda de explosión."
  },
  {
    question: "¿Qué temperatura puede alcanzar un arco eléctrico?",
    options: ["5,000°C", "10,000°C", "19,000°C"],
    correct: 2,
    explanation: "Un arco eléctrico puede alcanzar temperaturas extremas de hasta 19,000°C, más caliente que la superficie del sol."
  },
  {
    question: "¿Cuál es la primera regla de oro para trabajos sin tensión?",
    options: ["Usar EPP", "Corte visible de tensión", "Señalizar el área"],
    correct: 1,
    explanation: "La primera regla de oro es realizar un corte visible de tensión antes de cualquier trabajo."
  },
  {
    question: "¿Qué significa EPP en seguridad eléctrica?",
    options: ["Equipo de Protección Personal", "Equipo de Prevención Primaria", "Equipo de Prueba Profesional"],
    correct: 0,
    explanation: "EPP significa Equipo de Protección Personal, esencial para la seguridad del trabajador."
  },
  {
    question: "¿Cuál es el límite de energía incidente para quemaduras de segundo grado?",
    options: ["1.2 cal/cm²", "2.0 cal/cm²", "5.0 cal/cm²"],
    correct: 0,
    explanation: "El umbral para quemaduras de segundo grado es 1.2 cal/cm² (5 J/cm²)."
  },
  {
    question: "¿Qué normativa colombiana regula las instalaciones eléctricas?",
    options: ["NTC 2050", "ISO 9001", "OHSAS 18001"],
    correct: 0,
    explanation: "La NTC 2050 es el Código Eléctrico Colombiano que regula las instalaciones eléctricas."
  },
  {
    question: "¿Cuántas reglas de oro existen para trabajos sin tensión?",
    options: ["3 reglas", "5 reglas", "7 reglas"],
    correct: 1,
    explanation: "Existen 5 reglas de oro: corte visible, condenación, verificación, puesta a tierra y señalización."
  },
  {
    question: "¿Qué tipo de contacto eléctrico es más común?",
    options: ["Contacto directo", "Contacto indirecto", "Ambos por igual"],
    correct: 1,
    explanation: "El contacto indirecto es más común y menos perceptible, ocurre al tocar elementos metálicos accidentalmente energizados."
  },
  {
    question: "¿Qué resolución refuerza la seguridad eléctrica en Colombia?",
    options: ["Resolución 3673", "Resolución 5018", "Resolución 1409"],
    correct: 1,
    explanation: "La Resolución 5018 de 2024 modifica el RETIE para fortalecer la seguridad en el trabajo con electricidad."
  }
];

// Conceptos clave extraídos del documento
const conceptos = [
  {
    titulo: "Choque Eléctrico",
    definicion: "Contacto directo o indirecto con componentes energizados que provoca el paso de corriente por el cuerpo.",
    tip: "Siempre verifica la ausencia de tensión antes de trabajar",
    icono: <Zap className="w-6 h-6" />
  },
  {
    titulo: "Arco Eléctrico",
    definicion: "Fenómeno que ocurre cuando la energía eléctrica salta a través del aire, produciendo temperaturas extremas.",
    tip: "Mantén las distancias de seguridad establecidas",
    icono: <AlertTriangle className="w-6 h-6" />
  },
  {
    titulo: "EPP",
    definicion: "Equipo de Protección Personal diseñado específicamente para proteger contra riesgos eléctricos.",
    tip: "Inspecciona tu EPP antes de cada uso",
    icono: <HardHat className="w-6 h-6" />
  },
  {
    titulo: "Reglas de Oro",
    definicion: "Cinco pasos fundamentales para trabajar sin tensión de forma segura.",
    tip: "Nunca omitas ninguna de las 5 reglas de oro",
    icono: <Shield className="w-6 h-6" />
  },
  {
    titulo: "Distancias de Seguridad",
    definicion: "Límites mínimos de aproximación para prevenir accidentes eléctricos según el voltaje.",
    tip: "Respeta siempre las distancias mínimas establecidas",
    icono: <Eye className="w-6 h-6" />
  },
  {
    titulo: "Electropatología",
    definicion: "Rama de la medicina que estudia los efectos de la corriente eléctrica en el organismo humano.",
    tip: "Conoce los efectos para mejorar la prevención",
    icono: <Ear className="w-6 h-6" />
  }
];

const Index = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showQuiz, setShowQuiz] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setUserAnswers(newAnswers);
    
    if (answerIndex === quizData[currentQuestion].correct) {
      setScore(score + 1);
      toast.success("¡Correcto! Excelente conocimiento.");
    } else {
      toast.error("Incorrecto. Revisa la explicación.");
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizCompleted(false);
    setUserAnswers([]);
    setShowQuiz(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / quizData.length) * 100;
    if (percentage >= 90) return "¡Excelente! Tu conocimiento en seguridad eléctrica está en muy buen nivel.";
    if (percentage >= 70) return "¡Bien! Tienes una buena base, sigue aprendiendo.";
    if (percentage >= 50) return "Aceptable. Te recomendamos repasar los conceptos clave.";
    return "Necesitas reforzar tus conocimientos. La prevención salva vidas.";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100">
      {/* Encabezado */}
      <header className="relative bg-gradient-to-r from-blue-900 to-slate-800 text-white py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <img 
              src="./images/seguridad_electrica_1.jpeg" 
              alt="Seguridad Eléctrica" 
              className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-white/30 shadow-2xl"
            />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Seguridad Eléctrica y Medidas de Prevención
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
            Aprende a protegerte mientras trabajas con energía eléctrica
          </p>
          <div className="mt-8 flex justify-center">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Shield className="w-5 h-5 mr-2" />
              La prevención salva vidas
            </Badge>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {!showQuiz ? (
          <>
            {/* Sección de Conceptos Clave */}
            <section className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Conceptos Clave</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Domina estos fundamentos esenciales para trabajar de forma segura con electricidad
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {conceptos.map((concepto, index) => (
                  <Card key={index} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                          {concepto.icono}
                        </div>
                        <CardTitle className="text-lg">{concepto.titulo}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-700 mb-4 leading-relaxed">
                        {concepto.definicion}
                      </CardDescription>
                      <div className="bg-amber-50 border-l-4 border-amber-400 p-3 rounded">
                        <p className="text-sm font-medium text-amber-800">
                          💡 <strong>Tip:</strong> {concepto.tip}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Botón para iniciar quiz */}
            <section className="text-center mb-16">
              <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">¿Listo para el Desafío?</h3>
                <p className="text-gray-600 mb-6">
                  Pon a prueba tus conocimientos con nuestro quiz interactivo de 10 preguntas
                </p>
                <Button 
                  onClick={() => setShowQuiz(true)}
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 text-lg"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Iniciar Quiz
                </Button>
              </div>
            </section>
          </>
        ) : (
          /* Sección del Quiz */
          <section className="max-w-3xl mx-auto">
            {!quizCompleted ? (
              <Card className="shadow-xl">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-xl">
                      Pregunta {currentQuestion + 1} de {quizData.length}
                    </CardTitle>
                    <Badge variant="secondary" className="bg-white/20 text-white">
                      Puntuación: {score}/{quizData.length}
                    </Badge>
                  </div>
                  <Progress 
                    value={((currentQuestion + 1) / quizData.length) * 100} 
                    className="mt-4 bg-white/20"
                  />
                </CardHeader>
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-6 text-gray-800">
                    {quizData[currentQuestion].question}
                  </h3>
                  
                  <div className="space-y-3 mb-6">
                    {quizData[currentQuestion].options.map((option, index) => {
                      let buttonClass = "w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ";
                      
                      if (selectedAnswer === null) {
                        buttonClass += "border-gray-200 hover:border-blue-300 hover:bg-blue-50";
                      } else if (index === quizData[currentQuestion].correct) {
                        buttonClass += "border-green-500 bg-green-50 text-green-800";
                      } else if (index === selectedAnswer) {
                        buttonClass += "border-red-500 bg-red-50 text-red-800";
                      } else {
                        buttonClass += "border-gray-200 bg-gray-50 text-gray-500";
                      }
                      
                      return (
                        <button
                          key={index}
                          onClick={() => handleAnswerSelect(index)}
                          className={buttonClass}
                          disabled={selectedAnswer !== null}
                        >
                          <div className="flex items-center">
                            {selectedAnswer !== null && index === quizData[currentQuestion].correct && (
                              <CheckCircle className="w-5 h-5 mr-3 text-green-600" />
                            )}
                            {selectedAnswer !== null && index === selectedAnswer && index !== quizData[currentQuestion].correct && (
                              <XCircle className="w-5 h-5 mr-3 text-red-600" />
                            )}
                            <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                            {option}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  
                  {showExplanation && (
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded mb-6">
                      <h4 className="font-semibold text-blue-800 mb-2">Explicación:</h4>
                      <p className="text-blue-700">{quizData[currentQuestion].explanation}</p>
                    </div>
                  )}
                  
                  {showExplanation && (
                    <div className="flex justify-end">
                      <Button onClick={nextQuestion} className="bg-blue-600 hover:bg-blue-700">
                        {currentQuestion < quizData.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              /* Resultados del Quiz */
              <Card className="shadow-xl">
                <CardHeader className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-t-lg text-center">
                  <CardTitle className="text-2xl mb-2">¡Quiz Completado!</CardTitle>
                  <div className="text-4xl font-bold">
                    {score}/{quizData.length}
                  </div>
                  <p className="text-lg opacity-90">
                    {Math.round((score / quizData.length) * 100)}% de aciertos
                  </p>
                </CardHeader>
                <CardContent className="p-8 text-center">
                  <div className="mb-6">
                    <Progress value={(score / quizData.length) * 100} className="h-3 mb-4" />
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {getScoreMessage()}
                    </p>
                  </div>
                  
                  <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded mb-6">
                    <p className="text-amber-800 font-medium">
                      💡 <strong>Recuerda:</strong> La prevención es una actitud diaria. 
                      Cada procedimiento de seguridad que sigues puede salvar vidas.
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      onClick={resetQuiz}
                      variant="outline"
                      className="border-blue-600 text-blue-600 hover:bg-blue-50"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reiniciar Quiz
                    </Button>
                    <Button 
                      onClick={() => setShowQuiz(false)}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Volver a Conceptos
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </section>
        )}

        {/* Mensaje Final */}
        {!showQuiz && (
          <section className="text-center bg-gradient-to-r from-blue-900 to-slate-800 text-white py-12 px-6 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold mb-4">Recuerda: La Prevención Salva Vidas</h3>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Cada procedimiento de seguridad que sigues, cada EPP que usas correctamente, 
              y cada regla que respetas contribuye a crear un ambiente de trabajo más seguro para todos.
            </p>
            <div className="mt-6">
              <Badge variant="secondary" className="text-base px-6 py-2">
                <Shield className="w-5 h-5 mr-2" />
                Seguridad Eléctrica - Responsabilidad de Todos
              </Badge>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Index;

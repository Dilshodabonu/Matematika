import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Clock, CheckCircle, XCircle, RotateCcw, Play, Trophy, Target } from "lucide-react";
import { useState } from "react";

const Test = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes

  const questions = [
    {
      id: 1,
      question: "2x + 5 = 13 tenglamaning yechimi qanday?",
      options: ["x = 4", "x = 6", "x = 8", "x = 9"],
      correct: "x = 4"
    },
    {
      id: 2,
      question: "√64 ning qiymati nechaga teng?",
      options: ["6", "7", "8", "9"],
      correct: "8"
    },
    {
      id: 3,
      question: "Uchburchakning ichki burchaklari yig'indisi necha gradus?",
      options: ["90°", "180°", "270°", "360°"],
      correct: "180°"
    },
    {
      id: 4,
      question: "5! (5 faktorial) ning qiymati nechaga teng?",
      options: ["60", "100", "120", "150"],
      correct: "120"
    },
    {
      id: 5,
      question: "y = 2x + 3 chiziqli funksiyaning og'ma koeffitsienti nechaga teng?",
      options: ["1", "2", "3", "4"],
      correct: "2"
    }
  ];

  const testCategories = [
    {
      title: "Boshlang'ich test",
      description: "1-4 sinflar uchun asosiy matematik amallar",
      questions: 20,
      time: 30,
      difficulty: "Oson",
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "O'rta maktab testi",
      description: "5-9 sinflar uchun algebra va geometriya",
      questions: 25,
      time: 45,
      difficulty: "O'rta",
      color: "from-green-500 to-teal-600"
    },
    {
      title: "Yuqori sinf testi",
      description: "10-11 sinflar uchun murakkab masalalar",
      questions: 30,
      time: 60,
      difficulty: "Qiyin",
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "DTM tayyorgarlik",
      description: "Davlat test markazi formatidagi test",
      questions: 40,
      time: 90,
      difficulty: "Maxsus",
      color: "from-orange-500 to-red-600"
    }
  ];

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleNextQuestion = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedAnswer;
    setAnswers(newAnswers);
    setSelectedAnswer("");

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answer, index) => {
      if (answer === questions[index].correct) {
        correct++;
      }
    });
    return correct;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Oson": return "bg-green-100 text-green-700";
      case "O'rta": return "bg-yellow-100 text-yellow-700";
      case "Qiyin": return "bg-red-100 text-red-700";
      case "Maxsus": return "bg-purple-100 text-purple-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  if (showResults) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center px-4">
        <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-8 max-w-2xl w-full">
          <CardHeader className="text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-3xl">Test yakunlandi!</CardTitle>
            <CardDescription className="text-lg">
              Sizning natijangiz
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-800 mb-2">{percentage}%</div>
              <div className="text-xl text-gray-600">
                {score} ta to'g'ri javob {questions.length} tadan
              </div>
            </div>

            <Progress value={percentage} className="h-4" />

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">{score}</div>
                <div className="text-sm text-green-700">To'g'ri javoblar</div>
              </div>
              <div className="bg-red-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-red-600">{questions.length - score}</div>
                <div className="text-sm text-red-700">Noto'g'ri javoblar</div>
              </div>
            </div>

            <div className="text-center space-y-4">
              <div className="text-lg font-medium">
                {percentage >= 80 ? "Ajoyib natija! 🎉" : 
                 percentage >= 60 ? "Yaxshi natija! 👍" : 
                 "Ko'proq mashq qiling! 💪"}
              </div>
              
              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={() => {
                    setCurrentQuestion(0);
                    setAnswers([]);
                    setSelectedAnswer("");
                    setShowResults(false);
                  }}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Qayta urinish
                </Button>
                <Button variant="outline">
                  Batafsil natijalar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
     {/*} <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 mb-6">
              🧮 Bilimingizni sinang
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Matematik
              </span>
              <br />
              <span className="text-gray-800">testlar</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Turli darajadagi matematik testlar orqali bilimingizni sinang va 
              o'z darajangizni aniqlang. Professional tayyorlangan savollar bilan.
            </p>
          </div>
        </div>
      </section>*/}

      {/* Test Categories */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Test turlarini tanlang</h2>
            <p className="text-xl text-gray-600">O'z darajangizga mos testni toping</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testCategories.map((category, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${category.color}`}></div>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(category.difficulty)}>
                      {category.difficulty}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{category.time} min</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span>Savollar soni:</span>
                    <span className="font-medium">{category.questions} ta</span>
                  </div>
                  
                  <Button className={`w-full bg-gradient-to-r ${category.color} hover:opacity-90 text-white`}>
                    <Play className="w-4 h-4 mr-2" />
                    Testni boshlash
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Test */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Namuna test</h2>
            <p className="text-xl text-gray-600">Quyidagi testni ishlab ko'ring</p>
          </div>

          <Card className="bg-white/80 backdrop-blur-sm border-white/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">Matematik test</CardTitle>
                  <CardDescription>
                    Savol {currentQuestion + 1} / {questions.length}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">{formatTime(timeLeft)}</div>
                  <div className="text-sm text-gray-500">Qolgan vaqt</div>
                </div>
              </div>
              <Progress value={((currentQuestion + 1) / questions.length) * 100} className="mt-4" />
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {questions[currentQuestion].question}
                </h3>
                
                <RadioGroup value={selectedAnswer} onValueChange={handleAnswerSelect}>
                  {questions[currentQuestion].options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <RadioGroupItem value={option} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="flex justify-between pt-6 border-t border-gray-200">
                <Button 
                  variant="outline" 
                  disabled={currentQuestion === 0}
                  onClick={() => setCurrentQuestion(currentQuestion - 1)}
                >
                  Oldingi savol
                </Button>
                <Button 
                  onClick={handleNextQuestion}
                  disabled={!selectedAnswer}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                >
                  {currentQuestion === questions.length - 1 ? "Testni yakunlash" : "Keyingi savol"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Test statistikasi</h2>
            <p className="text-xl text-gray-600">Bizning platformadagi test natijalari</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">15,000+</div>
              <div className="text-gray-600">Ishlab chiqilgan testlar</div>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">85%</div>
              <div className="text-gray-600">O'rtacha natija</div>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">2,500+</div>
              <div className="text-gray-600">Faol foydalanuvchilar</div>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">24/7</div>
              <div className="text-gray-600">Mavjudlik</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Bilimingizni sinashga tayyormisiz?</h2>
          <p className="text-xl mb-8 opacity-90">
            Matematik testlarimiz orqali o'z darajangizni aniqlang va rivojlantiring
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
            <Play className="w-5 h-5 mr-2" />
            Testni boshlash
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Test;
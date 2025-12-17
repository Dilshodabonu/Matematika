import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users, Star, ChevronRight, Calculator, Target, Award } from "lucide-react";

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: "Boshlang'ich matematika",
      description: "1-4 sinflar uchun matematika asoslari",
      level: "Boshlang'ich",
      duration: "6 oy",
      students: 45,
      rating: 4.9,
      price: "300,000",
      color: "from-blue-500 to-indigo-600"
    },
    {
      id: 2,
      title: "O'rta maktab matematikasi",
      description: "5-9 sinflar uchun to'liq kurs",
      level: "O'rta",
      duration: "8 oy",
      students: 78,
      rating: 4.8,
      price: "450,000",
      color: "from-green-500 to-teal-600"
    },
    {
      id: 3,
      title: "Yuqori sinflar matematikasi",
      description: "10-11 sinflar uchun chuqur o'rganish",
      level: "Yuqori",
      duration: "10 oy",
      students: 62,
      rating: 4.9,
      price: "600,000",
      color: "from-purple-500 to-pink-600"
    },
    {
      id: 4,
      title: "DTM tayyorgarligi",
      description: "Davlat test markazi imtihonlariga tayyorgarlik",
      level: "Maxsus",
      duration: "4 oy",
      students: 89,
      rating: 4.9,
      price: "500,000",
      color: "from-orange-500 to-red-600"
    },
    {
      id: 5,
      title: "Olimpiada tayyorgarligi",
      description: "Matematika olimpiadalariga professional tayyorgarlik",
      level: "Maxsus",
      duration: "12 oy",
      students: 34,
      rating: 5.0,
      price: "800,000",
      color: "from-indigo-500 to-purple-600"
    },
    {
      id: 6,
      title: "Oliy matematika",
      description: "Universitetga tayyorgarlik va oliy matematika asoslari",
      level: "Oliy",
      duration: "6 oy",
      students: 56,
      rating: 4.8,
      price: "700,000",
      color: "from-teal-500 to-blue-600"
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Boshlang'ich": return "bg-blue-100 text-blue-700";
      case "O'rta": return "bg-green-100 text-green-700";
      case "Yuqori": return "bg-purple-100 text-purple-700";
      case "Maxsus": return "bg-orange-100 text-orange-700";
      case "Oliy": return "bg-indigo-100 text-indigo-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
     {/*} <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 mb-6">
              📚 Bizning kurslarimiz
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Matematika
              </span>
              <br />
              <span className="text-gray-800">kurslari</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Har xil darajadagi o'quvchilar uchun maxsus ishlab chiqilgan kurslar. 
              Professional o'qituvchilar va zamonaviy metodika bilan matematikani o'rganing.
            </p>
          </div>
        </div>
      </section>*/}

      {/* Courses Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <Card key={course.id} className="bg-white/80 backdrop-blur-sm border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${course.color}`}></div>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getLevelColor(course.level)}>
                      {course.level}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{course.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {course.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span>{course.students} o'quvchi</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div>
                      <span className="text-2xl font-bold text-gray-800">{course.price}</span>
                      <span className="text-gray-500 ml-1">so'm/oy</span>
                    </div>
                    <Button className={`bg-gradient-to-r ${course.color} hover:opacity-90 text-white`}>
                      Ro'yxatdan o'tish
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Kurslarimizning afzalliklari</h2>
            <p className="text-xl text-gray-600">Nega bizning kurslarimizni tanlashingiz kerak</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Zamonaviy metodika</h3>
              <p className="text-gray-600 text-sm">
                Eng so'nggi ta'lim texnologiyalari va interaktiv darslar
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Kichik guruhlar</h3>
              <p className="text-gray-600 text-sm">
                Har bir o'quvchiga individual e'tibor va yordam
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Maqsadli yondashuv</h3>
              <p className="text-gray-600 text-sm">
                Har bir o'quvchining maqsadiga qarab maxsus dastur
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Kafolatli natija</h3>
              <p className="text-gray-600 text-sm">
                98% o'quvchilarimiz muvaffaqiyatli natijaga erishadi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">To'lov rejalari</h2>
            <p className="text-xl text-gray-600">O'zingizga mos rejani tanlang</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl">Standart</CardTitle>
                <div className="text-4xl font-bold text-gray-800 mt-4">
                  400,000
                  <span className="text-lg text-gray-500 font-normal"> so'm/oy</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Haftada 2 ta dars</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Guruhda 8-10 o'quvchi</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Uy vazifalari nazorati</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Oylik test</span>
                  </div>
                </div>
                <Button className="w-full mt-6" variant="outline">
                  Tanlash
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-6 relative overflow-hidden">
              <Badge className="absolute top-4 right-4 bg-white text-blue-600">
                Mashhur
              </Badge>
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl">Premium</CardTitle>
                <div className="text-4xl font-bold mt-4">
                  600,000
                  <span className="text-lg opacity-80 font-normal"> so'm/oy</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-sm">Haftada 3 ta dars</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-sm">Guruhda 5-6 o'quvchi</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-sm">Individual konsultatsiya</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-sm">Haftada 2 marta test</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-sm">Ota-onalar bilan uchrashuv</span>
                  </div>
                </div>
                <Button className="w-full mt-6 bg-white text-blue-600 hover:bg-gray-100">
                  Tanlash
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl">Individual</CardTitle>
                <div className="text-4xl font-bold text-gray-800 mt-4">
                  1,000,000
                  <span className="text-lg text-gray-500 font-normal"> so'm/oy</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Individual darslar</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Moslashuvchan jadval</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Maxsus dastur</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">24/7 qo'llab-quvvatlash</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Tezkor natija</span>
                  </div>
                </div>
                <Button className="w-full mt-6" variant="outline">
                  Tanlash
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Bugun boshlang!</h2>
          <p className="text-xl mb-8 opacity-90">
            Matematika bo'yicha bilimingizni oshirish uchun eng yaxshi vaqt - hozir
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
            <ChevronRight className="w-5 h-5 mr-2" />
            Bepul sinov darsiga yozilish
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Courses;
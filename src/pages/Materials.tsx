import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Download, Eye, Clock, Star, ChevronRight } from "lucide-react";

const Materials = () => {
  const materials = [
    {
      id: 1,
      title: "Algebra asoslari",
      description: "7-9 sinflar uchun algebra bo'yicha to'liq darslik",
      category: "Algebra",
      level: "O'rta",
      pages: 245,
      downloads: 1250,
      rating: 4.8,
      color: "from-blue-500 to-indigo-600"
    },
    {
      id: 2,
      title: "Geometriya darsligi",
      description: "Planimetriya va stereometriya asoslari",
      category: "Geometriya",
      level: "O'rta",
      pages: 320,
      downloads: 980,
      rating: 4.9,
      color: "from-green-500 to-teal-600"
    },
    {
      id: 3,
      title: "Matematik analiz",
      description: "Oliy matematika bo'yicha fundamental darslik",
      category: "Analiz",
      level: "Oliy",
      pages: 450,
      downloads: 750,
      rating: 4.7,
      color: "from-purple-500 to-pink-600"
    },
    {
      id: 4,
      title: "DTM test topshiriqlari",
      description: "Davlat test markazi uchun tayyorgarlik materiallari",
      category: "Test",
      level: "Maxsus",
      pages: 180,
      downloads: 2100,
      rating: 4.9,
      color: "from-orange-500 to-red-600"
    },
    {
      id: 5,
      title: "Olimpiada masalalari",
      description: "Matematika olimpiadasi uchun murakkab masalalar",
      category: "Olimpiada",
      level: "Maxsus",
      pages: 280,
      downloads: 650,
      rating: 5.0,
      color: "from-indigo-500 to-purple-600"
    },
    {
      id: 6,
      title: "Boshlang'ich matematika",
      description: "1-4 sinflar uchun interaktiv darslik",
      category: "Boshlang'ich",
      level: "Boshlang'ich",
      pages: 150,
      downloads: 1800,
      rating: 4.8,
      color: "from-teal-500 to-blue-600"
    }
  ];

  const categories = [
    { name: "Barchasi", count: 24, active: true },
    { name: "Algebra", count: 8 },
    { name: "Geometriya", count: 6 },
    { name: "Analiz", count: 4 },
    { name: "Test", count: 3 },
    { name: "Olimpiada", count: 3 }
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
              📚 O'quv materiallari
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Darslik va
              </span>
              <br />
              <span className="text-gray-800">qo'llanmalar</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Matematika bo'yicha eng yaxshi darsliklar va qo'llanmalar. 
              Professional o'qituvchilar tomonidan tayyorlangan sifatli materiallar.
            </p>
          </div>
        </div>
      </section>*/}

      {/* Categories */}
      <section className="py-8 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={category.active ? "default" : "outline"}
                className={`${
                  category.active 
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white" 
                    : "bg-white/80 hover:bg-blue-50"
                }`}
              >
                {category.name}
                <Badge variant="secondary" className="ml-2">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {materials.map((material) => (
              <Card key={material.id} className="bg-white/80 backdrop-blur-sm border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${material.color}`}></div>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getLevelColor(material.level)}>
                      {material.level}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{material.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{material.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {material.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-gray-500" />
                      <span>{material.pages} sahifa</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Download className="w-4 h-4 text-gray-500" />
                      <span>{material.downloads} yuklab olindi</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Mashhurlik</span>
                      <span>{Math.round((material.downloads / 2500) * 100)}%</span>
                    </div>
                    <Progress value={(material.downloads / 2500) * 100} className="h-2" />
                  </div>
                  
                  <div className="flex gap-2 pt-4 border-t border-gray-200">
                    <Button className={`flex-1 bg-gradient-to-r ${material.color} hover:opacity-90 text-white`}>
                      <Download className="w-4 h-4 mr-2" />
                      Yuklab olish
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4" />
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
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Materiallarimizning afzalliklari</h2>
            <p className="text-xl text-gray-600">Nega bizning darsliklarni tanlashingiz kerak</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Professional tuzilgan</h3>
              <p className="text-gray-600 text-sm">
                Tajribali o'qituvchilar tomonidan ishlab chiqilgan
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Download className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Bepul yuklab olish</h3>
              <p className="text-gray-600 text-sm">
                Barcha materiallar to'liq bepul va cheklovsiz
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Muntazam yangilanish</h3>
              <p className="text-gray-600 text-sm">
                Materiallar doimiy ravishda yangilanib turadi
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Yuqori sifat</h3>
              <p className="text-gray-600 text-sm">
                Barcha materiallar sifat nazoratidan o'tgan
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Downloads */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Eng mashhur materiallar</h2>
            <p className="text-xl text-gray-600">O'quvchilar tomonidan eng ko'p yuklab olingan darsliklar</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-6">
              <CardHeader className="px-0 pt-0">
                <div className="flex items-center justify-between">
                  <Badge className="bg-white/20 text-white">
                    #1 Mashhur
                  </Badge>
                  <div className="text-right">
                    <div className="text-2xl font-bold">2,100</div>
                    <div className="text-sm opacity-80">yuklab olindi</div>
                  </div>
                </div>
                <CardTitle className="text-xl mt-4">DTM test topshiriqlari</CardTitle>
                <CardDescription className="text-blue-100">
                  Davlat test markazi uchun eng to'liq tayyorgarlik materiallari
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                  <Download className="w-4 h-4 mr-2" />
                  Yuklab olish
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
              <CardHeader className="px-0 pt-0">
                <div className="flex items-center justify-between">
                  <Badge className="bg-green-100 text-green-700">
                    #2 Mashhur
                  </Badge>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-800">1,800</div>
                    <div className="text-sm text-gray-500">yuklab olindi</div>
                  </div>
                </div>
                <CardTitle className="text-xl mt-4">Boshlang'ich matematika</CardTitle>
                <CardDescription>
                  1-4 sinflar uchun eng yaxshi interaktiv darslik
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <Button className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Yuklab olish
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
              <CardHeader className="px-0 pt-0">
                <div className="flex items-center justify-between">
                  <Badge className="bg-purple-100 text-purple-700">
                    #3 Mashhur
                  </Badge>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-800">1,250</div>
                    <div className="text-sm text-gray-500">yuklab olindi</div>
                  </div>
                </div>
                <CardTitle className="text-xl mt-4">Algebra asoslari</CardTitle>
                <CardDescription>
                  7-9 sinflar uchun to'liq algebra darsligi
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Yuklab olish
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Barcha materiallarni ko'ring!</h2>
          <p className="text-xl mb-8 opacity-90">
            Bizning to'liq kutubxonamizda 100+ dan ortiq sifatli darslik mavjud
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
            <ChevronRight className="w-5 h-5 mr-2" />
            Barcha materiallarni ko'rish
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Materials;
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, BookOpen, Calculator, Users, Award, ChevronRight, Star, Play, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
     {/*} <header className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                MO'M
              </span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Bosh sahifa</Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Haqida</Link>
              <Link to="/courses" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Kurslar</Link>
              <Link to="/materials" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Darslik</Link>
              <Link to="/books" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Kitoblar</Link>
              <Link to="/test" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Test</Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Aloqa</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input 
                  placeholder="Qidiruv..." 
                  className="pl-10 w-64 bg-white/50 border-white/20 focus:bg-white"
                />
              </div>
              <Button variant="outline" size="sm" className="hidden md:flex">
                Admin
              </Button>
            </div>
          </div>
        </div>
      </header>*/}

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                  🎓 Professional ta'lim markazi
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Matematika
                  </span>
                  <br />
                  <span className="text-gray-800">O'quv Markazi</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Oliy natijalarga erishing — chuqur tushuncha, aniq metodika va ishonchli ustozlar bilan. 
                  Zamonaviy ta'lim texnologiyalari va individual yondashuv.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Kurslarni ko'rish
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-blue-200 hover:bg-blue-50 px-8 py-3">
                  <Play className="w-5 h-5 mr-2" />
                  Testga kirish
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-indigo-200 hover:bg-indigo-50 px-8 py-3">
                  <Phone className="w-5 h-5 mr-2" />
                  Bog'lanish
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">500+</div>
                  <div className="text-sm text-gray-600">O'quvchilar</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">15+</div>
                  <div className="text-sm text-gray-600">Kurslar</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">98%</div>
                  <div className="text-sm text-gray-600">Muvaffaqiyat</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-4 text-white text-center">
                    <div className="text-2xl font-bold">∫</div>
                    <div className="text-xs">Integral</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl p-4 text-white text-center">
                    <div className="text-2xl font-bold">π</div>
                    <div className="text-xs">Pi</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-xl p-4 text-white text-center">
                    <div className="text-2xl font-bold">∑</div>
                    <div className="text-xs">Summa</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-white/20 rounded-lg p-3">
                    <div className="text-sm font-mono">f(x) = ax² + bx + c</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <div className="text-sm font-mono">lim(x→∞) f(x) = L</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <div className="text-sm font-mono">∂f/∂x = f'(x)</div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Nega aynan bizni tanlashingiz kerak?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Zamonaviy ta'lim metodlari va professional yondashuv bilan matematikani oson o'rganing
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white/80 backdrop-blur-sm border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Professional ustozlar</CardTitle>
                <CardDescription>
                  Tajribali va malakali o'qituvchilar bilan individual yondashuv
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Zamonaviy metodika</CardTitle>
                <CardDescription>
                  Eng so'nggi ta'lim texnologiyalari va interaktiv darslar
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Yuqori natijalar</CardTitle>
                <CardDescription>
                  O'quvchilarimizning 98% kafolatli muvaffaqiyat ko'rsatkichi
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-4">
                Bilim sari birinchi qadamni qo'ying!
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Bugun biz bilan bog'laning va matematika olamiga sayohat boshlang
              </p>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                <ChevronRight className="w-5 h-5 mr-2" />
                Bog'lanish
              </Button>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold text-gray-800">Yangiliklar</h2>
            <Button variant="outline" className="hidden sm:flex">
              Barchasini ko'rish
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white/80 backdrop-blur-sm border-white/20 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <Badge className="w-fit bg-blue-100 text-blue-700">Yangilik</Badge>
                <CardTitle className="text-lg">Yangi kurs: Oliy matematika asoslari</CardTitle>
                <CardDescription>
                  Universitetga tayyorgarlik ko'rayotgan o'quvchilar uchun maxsus kurs ochildi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-gray-500">
                  <span>10 dekabr, 2024</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <Badge className="w-fit bg-green-100 text-green-700">E'lon</Badge>
                <CardTitle className="text-lg">Olimpiada tayyorgarligi</CardTitle>
                <CardDescription>
                  Matematika olimpiadasiga tayyorgarlik kurslari yanvar oyidan boshlanadi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-gray-500">
                  <span>8 dekabr, 2024</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <Badge className="w-fit bg-purple-100 text-purple-700">Muvaffaqiyat</Badge>
                <CardTitle className="text-lg">O'quvchilarimizning yutuqlari</CardTitle>
                <CardDescription>
                  Bu yil 25 nafar o'quvchimiz respublika olimpiadasida g'olib bo'ldi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-gray-500">
                  <span>5 dekabr, 2024</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">Matematika O'quv Markazi</span>
              </div>
              <p className="text-gray-400">
                Professional ta'lim va zamonaviy yondashuv bilan matematikani o'rganing
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Tezkor havolalar</h3>
              <div className="space-y-2">
                <Link to="/about" className="block text-gray-400 hover:text-white transition-colors">Haqida</Link>
                <Link to="/courses" className="block text-gray-400 hover:text-white transition-colors">Kurslar</Link>
                <Link to="/materials" className="block text-gray-400 hover:text-white transition-colors">Darslik</Link>
                <Link to="/test" className="block text-gray-400 hover:text-white transition-colors">Test</Link>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Aloqa</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-gray-400">
                  <Phone className="w-4 h-4" />
                  <span>+998 90 123 45 67</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-400">
                  <Mail className="w-4 h-4" />
                  <span>info@matematika.uz</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span>Toshkent, Uzbekiston</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Ijtimoiy tarmoqlar</h3>
              <div className="flex space-x-4">
                <Button size="sm" variant="outline" className="border-gray-600 text-gray-400 hover:text-white hover:border-white">
                  Telegram
                </Button>
                <Button size="sm" variant="outline" className="border-gray-600 text-gray-400 hover:text-white hover:border-white">
                  Instagram
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Matematika O'quv Markazi. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
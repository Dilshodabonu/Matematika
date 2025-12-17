import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Award, Target, BookOpen, Calculator, ChevronRight, Star } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
     {/*} <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 mb-6">
              🏢 Bizning hikoyamiz
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Matematika O'quv Markazi
              </span>
              <br />
              <span className="text-gray-800">haqida</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              2015 yildan beri biz minglab o'quvchilarga matematikani sevishga va chuqur tushunishga yordam berib kelmoqdamiz. 
              Bizning maqsadimiz - har bir o'quvchining matematik qobiliyatlarini ochish va rivojlantirish.
            </p>
          </div>
        </div>
      </section>*/}

      {/* Mission & Vision */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-8">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl">Bizning maqsadimiz</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  Har bir o'quvchiga sifatli matematika ta'limini taqdim etish va ularning intellektual 
                  salohiyatini to'liq ochishga yordam berish. Biz matematikani qiyin fan sifatida emas, 
                  balki qiziqarli va foydali bilim sohasi sifatida ko'rsatishga intilamiz.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-8">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl">Bizning ko'zgu</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  O'zbekistondagi eng yaxshi matematika ta'lim markazi bo'lish va xalqaro standartlarga 
                  mos ta'lim berish. Bizning o'quvchilarimiz dunyoning istalgan universitetida 
                  muvaffaqiyatli o'qiy olishlarini ta'minlash.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Bizning yutuqlarimiz</h2>
            <p className="text-xl text-gray-600">Raqamlar bizning muvaffaqiyatimizni ko'rsatadi</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">2500+</div>
              <div className="text-gray-600">Bitiruvchilar</div>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">150+</div>
              <div className="text-gray-600">Olimpiada g'oliblari</div>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">25+</div>
              <div className="text-gray-600">Kurslar</div>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">9</div>
              <div className="text-gray-600">Yillik tajriba</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Bizning jamoa</h2>
            <p className="text-xl text-gray-600">Professional va tajribali o'qituvchilar</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white/80 backdrop-blur-sm border-white/20 text-center p-6">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">AK</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Akmal Karimov</h3>
              <p className="text-gray-600 mb-4">Bosh o'qituvchi</p>
              <p className="text-sm text-gray-500">
                15 yillik tajriba, Matematika fanlari nomzodi
              </p>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 text-center p-6">
              <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">DN</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Dilnoza Nazarova</h3>
              <p className="text-gray-600 mb-4">Katta o'qituvchi</p>
              <p className="text-sm text-gray-500">
                12 yillik tajriba, Olimpiada murabbiysi
              </p>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 text-center p-6">
              <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-teal-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">JS</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Jasur Saidov</h3>
              <p className="text-gray-600 mb-4">O'qituvchi</p>
              <p className="text-sm text-gray-500">
                8 yillik tajriba, Oliy matematika mutaxassisi
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Bizning qadriyatlarimiz</h2>
            <p className="text-xl text-gray-600">Biz nimaga e'tiqod qilamiz</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Sifatli ta'lim</h3>
              <p className="text-gray-600">
                Har bir darsda yuqori sifat va professional yondashuv
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Individual yondashuv</h3>
              <p className="text-gray-600">
                Har bir o'quvchining ehtiyojlarini hisobga olish
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Maqsadga yo'nalganlik</h3>
              <p className="text-gray-600">
                Aniq maqsadlar va ularni erishish yo'llari
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Bizga qo'shiling!</h2>
          <p className="text-xl mb-8 opacity-90">
            Matematika olamiga sayohat boshlash uchun bugun biz bilan bog'laning
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
            <ChevronRight className="w-5 h-5 mr-2" />
            Ro'yxatdan o'tish
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;
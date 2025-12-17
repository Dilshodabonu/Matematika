import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      {/*<section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 mb-6">
              📞 Biz bilan bog'laning
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Aloqa
              </span>
              <br />
              <span className="text-gray-800">ma'lumotlari</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Savollaringiz bormi? Biz bilan bog'laning va professional maslahat oling. 
              Bizning jamoamiz sizga yordam berishga doim tayyor.
            </p>
          </div>
        </div>
      </section>*/}

      {/* Contact Info & Form */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Biz bilan bog'laning</h2>
                <p className="text-gray-600 mb-8">
                  Matematika o'rganish bo'yicha savollaringiz yoki kurslarimiz haqida ma'lumot olish uchun 
                  biz bilan bog'laning. Biz sizga eng yaxshi yechimni taklif qilamiz.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Telefon raqamlar</h3>
                      <div className="space-y-1 text-gray-600">
                        <p>+998 90 123 45 67</p>
                        <p>+998 91 234 56 78</p>
                        <p className="text-sm text-gray-500">Dushanba-Shanba: 8:00-20:00</p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Elektron pochta</h3>
                      <div className="space-y-1 text-gray-600">
                        <p>info@matematika.uz</p>
                        <p>admin@matematika.uz</p>
                        <p className="text-sm text-gray-500">24 soat ichida javob beramiz</p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Manzil</h3>
                      <div className="space-y-1 text-gray-600">
                        <p>Toshkent shahri, Yunusobod tumani</p>
                        <p>Amir Temur ko'chasi, 108-uy</p>
                        <p className="text-sm text-gray-500">Metro: Yunusobod (5 daqiqa piyoda)</p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Ish vaqti</h3>
                      <div className="space-y-1 text-gray-600">
                        <p>Dushanba - Juma: 8:00 - 20:00</p>
                        <p>Shanba: 9:00 - 18:00</p>
                        <p className="text-sm text-gray-500">Yakshanba: Dam olish kuni</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-8">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-2xl">Xabar yuborish</CardTitle>
                  <CardDescription>
                    Formani to'ldiring va biz tez orada siz bilan bog'lanamiz
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-0 pb-0">
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Ism
                        </label>
                        <Input placeholder="Ismingizni kiriting" id="name" name="name" type="text"  required aria-required="true"  />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Familiya
                        </label>
                        <Input placeholder="Familiyangizni kiriting" id="name" name="name" type="text" required aria-required="true"  />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Telefon raqam
                      </label>
                      <Input placeholder="+998 90 123 45 67" id="telefon" name="telefon" type="tel"  />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Elektron pochta
                      </label>
                      <Input type="email" placeholder="email@example.com" id="email" name="email"  required aria-required="true"  />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mavzu
                      </label>
                      <Input placeholder="Xabar mavzusi" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Xabar
                      </label>
                      <Textarea 
                        placeholder="Xabaringizni yozing..." 
                        rows={5}
                      />
                    </div>

                    <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3">
                      <Send className="w-5 h-5 mr-2" />
                      Xabar yuborish
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Bizning joylashuvimiz</h2>
            <p className="text-xl text-gray-600">Bizni topish oson - markaziy joyda joylashganmiz</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-3xl p-8">
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Interaktiv xarita</h3>
                <p className="text-gray-600 mb-4">
                  Toshkent shahri, Yunusobod tumani<br />
                  Amir Temur ko'chasi, 108-uy
                </p>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Xaritada ko'rish
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Tez-tez so'raladigan savollar</h2>
            <p className="text-xl text-gray-600">Eng ko'p so'raladigan savollarga javoblar</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-lg">Kurslar qachon boshlanadi?</CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <p className="text-gray-600">
                  Kurslar har oy boshida boshlanadi. Shuningdek, individual darslar uchun 
                  istalgan vaqtda ro'yxatdan o'tishingiz mumkin.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-lg">Sinov darsi bormi?</CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <p className="text-gray-600">
                  Ha, barcha yangi o'quvchilar uchun bepul sinov darsi mavjud. 
                  Bu sizga o'qituvchi va metodikamiz bilan tanishish imkonini beradi.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-lg">To'lov usullari qanday?</CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <p className="text-gray-600">
                  Naqd pul, bank kartasi yoki bank o'tkazmasi orqali to'lashingiz mumkin. 
                  Shuningdek, bo'lib to'lash imkoniyati ham mavjud.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-lg">Online darslar bormi?</CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <p className="text-gray-600">
                  Ha, biz online va offline darslarni taklif qilamiz. 
                  Online darslar Zoom platformasi orqali o'tkaziladi.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Hali ham savollaringiz bormi?</h2>
          <p className="text-xl mb-8 opacity-90">
            Biz bilan bog'laning va barcha savollaringizga javob oling
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Phone className="w-5 h-5 mr-2" />
              Qo'ng'iroq qilish
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3">
              <MessageCircle className="w-5 h-5 mr-2" />
              Telegram orqali yozish
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
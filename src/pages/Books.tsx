import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Download, Star, Users, Clock, Eye } from "lucide-react";

const Books = () => {
  const books = [
    {
      id: 1,
      title: "Matematika entsiklopediyasi",
      author: "Prof. A. Karimov",
      description: "Matematikaning barcha sohalarini qamrab olgan to'liq qo'llanma",
      category: "Entsiklopediya",
      pages: 850,
      year: 2024,
      rating: 4.9,
      downloads: 3200,
      price: "Bepul",
      cover: "bg-gradient-to-br from-blue-600 to-indigo-700",
      coverImage: "/images/cover-1.jpg",
      fileUrl: "/files/book-1.pdf"
    },
    {
      id: 2,
      title: "Algebra va sonlar nazariyasi",
      author: "Dr. M. Nazarov",
      description: "Oliy matematika bo'yicha fundamental asarlar to'plami",
      category: "Algebra",
      pages: 650,
      year: 2023,
      rating: 4.8,
      downloads: 2800,
      price: "Bepul",
      cover: "bg-gradient-to-br from-green-600 to-teal-700"
    },
    {
      id: 3,
      title: "Geometriya va trigonometriya",
      author: "Prof. S. Abdullayev",
      description: "Planimetriya va stereometriya bo'yicha to'liq kurs",
      category: "Geometriya",
      pages: 520,
      year: 2024,
      rating: 4.7,
      downloads: 2400,
      price: "Bepul",
      cover: "bg-gradient-to-br from-purple-600 to-pink-700"
    },
    {
      id: 4,
      title: "Matematik analiz asoslari",
      author: "Dr. F. Rahimov",
      description: "Differensial va integral hisob bo'yicha darslik",
      category: "Analiz",
      pages: 720,
      year: 2023,
      rating: 4.9,
      downloads: 1900,
      price: "Bepul",
      cover: "bg-gradient-to-br from-orange-600 to-red-700"
    },
    {
      id: 5,
      title: "Ehtimollar nazariyasi",
      author: "Prof. N. Toshmatov",
      description: "Statistika va ehtimollar nazariyasi bo'yicha qo'llanma",
      category: "Statistika",
      pages: 480,
      year: 2024,
      rating: 4.6,
      downloads: 1600,
      price: "Bepul",
      cover: "bg-gradient-to-br from-indigo-600 to-purple-700"
    },
    {
      id: 6,
      title: "Diskret matematika",
      author: "Dr. O. Ismoilov",
      description: "Dasturlash va informatika uchun matematik asoslar",
      category: "Diskret",
      pages: 420,
      year: 2023,
      rating: 4.5,
      downloads: 1400,
      price: "Bepul",
      cover: "bg-gradient-to-br from-teal-600 to-blue-700"
    }
  ];

  const categories = [
    { name: "Barchasi", count: 24, active: true },
    { name: "Algebra", count: 6 },
    { name: "Geometriya", count: 5 },
    { name: "Analiz", count: 4 },
    { name: "Statistika", count: 3 },
    { name: "Diskret", count: 3 },
    { name: "Entsiklopediya", count: 3 }
  ];

  const featuredAuthors = [
    {
      name: "Prof. Akmal Karimov",
      title: "Matematika fanlari doktori",
      books: 12,
      speciality: "Algebra va sonlar nazariyasi",
      avatar: "AK"
    },
    {
      name: "Dr. Murod Nazarov", 
      title: "Fizika-matematika fanlari nomzodi",
      books: 8,
      speciality: "Matematik analiz",
      avatar: "MN"
    },
    {
      name: "Prof. Sardor Abdullayev",
      title: "Matematika fanlari doktori",
      books: 10,
      speciality: "Geometriya va trigonometriya",
      avatar: "SA"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
    {/*} <section className="py-20 px-4">
        <div className="container mx-auto">
        <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 mb-6">
              📖 Elektron kutubxona
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Matematik
              </span>
              <br />
              <span className="text-gray-800">kitoblar</span>
            </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
              Matematika bo'yicha eng yaxshi kitoblar va qo'llanmalar to'plami. 
              Professional mualliflar tomonidan yozilgan sifatli adabiyotlar.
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

      {/* Books Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {books.map((book) => (
              <Card key={book.id} className="bg-white/80 backdrop-blur-sm border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                <CardHeader className="pb-4">
                  {/* Book Cover */}
                  <div className={`${book.cover} rounded-lg p-6 text-white mb-4 relative overflow-hidden`}>
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-white/20 text-white">
                        {book.category}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <BookOpen className="w-8 h-8 opacity-50" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{book.pages}</div>
                      <div className="text-sm opacity-80">sahifa</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs">
                      {book.year}-yil
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{book.rating}</span>
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl leading-tight">{book.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    <span className="font-medium">{book.author}</span>
                    <br />
                    {book.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Download className="w-4 h-4 text-gray-500" />
                      <span>{book.downloads} yuklab olindi</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Eye className="w-4 h-4 text-gray-500" />
                      <span>Ko'rish</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div>
                      <span className="text-2xl font-bold text-green-600">{book.price}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                        <Download className="w-4 h-4 mr-2" />
                         <a href="https://ilmlar.uz/wp-content/uploads/2024/11/Didaktik-oyinlar-Boshlangich.pdf?ysclid=mja7uypnlu435192558">Yuklab olish</a> 
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Authors */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Mashhur mualliflar</h2>
            <p className="text-xl text-gray-600">Bizning platformadagi eng yaxshi yozuvchilar</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredAuthors.map((author, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-white/20 text-center p-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{author.avatar}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{author.name}</h3>
                <p className="text-gray-600 mb-2">{author.title}</p>
                <p className="text-sm text-gray-500 mb-4">{author.speciality}</p>
                <div className="flex items-center justify-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <BookOpen className="w-4 h-4 text-gray-500" />
                    <span>{author.books} kitob</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span>Mashhur</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reading Statistics */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">O'qish statistikasi</h2>
            <p className="text-xl text-gray-600">Bizning kutubxonamizning ko'rsatkichlari</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">150+</div>
              <div className="text-gray-600">Kitoblar soni</div>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">25,000+</div>
              <div className="text-gray-600">Yuklab olingan</div>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">5,000+</div>
              <div className="text-gray-600">Faol o'quvchilar</div>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2">4.8</div>
              <div className="text-gray-600">O'rtacha reyting</div>
            </div>
          </div>
        </div>
      </section>

      {/* New Releases */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Yangi nashrlar</h2>
            <p className="text-xl text-gray-600">So'nggi qo'shilgan kitoblar</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-6">
              <CardHeader className="px-0 pt-0">
                <Badge className="bg-white/20 text-white w-fit">
                  Yangi
                </Badge>
                <CardTitle className="text-xl mt-4">Matematika entsiklopediyasi</CardTitle>
                <CardDescription className="text-blue-100">
                  Prof. A. Karimov tomonidan yozilgan eng to'liq qo'llanma
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm">
                    <span>850 sahifa</span>
                    <span>2024-yil</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>4.9</span>
                  </div>
                </div>
                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                  <Download className="w-4 h-4 mr-2" />
                  Yuklab olish
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
              <CardHeader className="px-0 pt-0">
                <Badge className="bg-green-100 text-green-700 w-fit">
                  Mashhur
                </Badge>
                <CardTitle className="text-xl mt-4">Geometriya va trigonometriya</CardTitle>
                <CardDescription>
                  Prof. S. Abdullayev ning eng yaxshi asari
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center space-x-4">
                    <span>520 sahifa</span>
                    <span>2024-yil</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span>4.7</span>
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Yuklab olish
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 p-6">
              <CardHeader className="px-0 pt-0">
                <Badge className="bg-purple-100 text-purple-700 w-fit">
                  Tavsiya etiladi
                </Badge>
                <CardTitle className="text-xl mt-4">Ehtimollar nazariyasi</CardTitle>
                <CardDescription>
                  Prof. N. Toshmatov ning fundamental asari
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center space-x-4">
                    <span>480 sahifa</span>
                    <span>2024-yil</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span>4.6</span>
                  </div>
                </div>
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
          <h2 className="text-4xl font-bold mb-4">Kutubxonamizni kashf eting!</h2>
          <p className="text-xl mb-8 opacity-90">
            150+ dan ortiq matematik kitob va qo'llanmalar sizni kutmoqda
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
            <BookOpen className="w-5 h-5 mr-2" />
            Barcha kitoblarni ko'rish
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Books;
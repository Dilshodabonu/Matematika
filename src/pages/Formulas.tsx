import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Copy } from "lucide-react";

type Formula = {
  id: number;
  title: string;
  formula: string;
};

const algebraFormulas: Formula[] = [
  { id: 1, title: "Kvadrat tenglama yechimi (Quadratic formula)", formula: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}" },
  { id: 2, title: "Kvadrat ifoda: (a+b)^2", formula: "(a + b)^2 = a^2 + 2ab + b^2" },
  { id: 3, title: "Kvadrat ifoda: (a-b)^2", formula: "(a - b)^2 = a^2 - 2ab + b^2" },
  { id: 4, title: "Farq kvadrati", formula: "a^2 - b^2 = (a - b)(a + b)" },
  { id: 5, title: "Kubni ochish: (a+b)^3", formula: "(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3" },
  { id: 6, title: "Kubni ochish: (a-b)^3", formula: "(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3" },
  { id: 7, title: "Binom teoremasi (general)", formula: "(a+b)^n = \\sum_{k=0}^n \\binom{n}{k} a^{n-k} b^k" },
  { id: 8, title: "Arifmetik progressiya summasi", formula: "S_n = \\frac{n}{2}(a_1 + a_n)" },
  { id: 9, title: "Arifmetik progressiya n-chi elementi", formula: "a_n = a_1 + (n-1)d" },
  { id: 10, title: "Geometrik progressiya summasi (n ta)", formula: "S_n = a_1 \\frac{1-r^n}{1-r}" },
  { id: 11, title: "Geometrik progressiya inf sum (|r|<1)", formula: "S = \\frac{a_1}{1-r}" },
  { id: 12, title: "Kvadrat ildiz xossalari", formula: "(\\sqrt{a}) (\\sqrt{b}) = \\sqrt{ab}" },
  { id: 13, title: "Logarifm o'zaro bog'lanishi", formula: "\\log_a b = \\frac{\\log_c b}{\\log_c a}" },
  { id: 14, title: "Logarifm ko'paytma", formula: "\\log(ab) = \\log a + \\log b" },
  { id: 15, title: "Logarifm bo'linma", formula: "\\log(\\frac{a}{b}) = \\log a - \\log b" },
  { id: 16, title: "Eksponensial va logarifm inversi", formula: "a^{\\log_a x} = x" },
  { id: 17, title: "Kvadrat ildizni ifodalash", formula: "\\sqrt[n]{a} = a^{1/n}" },
  { id: 18, title: "Mablag' almashtirish identitasi", formula: "(a+b)(a^2 - ab + b^2) = a^3 + b^3" },
  { id: 19, title: "Sum of squares factoring", formula: "a^2 + b^2 = (a+bi)(a-bi) \\text{ (kompleks)}" },
  { id: 20, title: "Cauchy-Schwarz inequality (1D form)", formula: "(\\sum a_i b_i)^2 \\le (\\sum a_i^2)(\\sum b_i^2)" },
  { id: 21, title: "Permutatsiyalar soni", formula: "P(n,k) = \\frac{n!}{(n-k)!}" },
  { id: 22, title: "Kombinatsiyalar soni", formula: "C(n,k) = \\binom{n}{k} = \\frac{n!}{k!(n-k)!}" },
  { id: 23, title: "Newtonning binom koeffitsiyenti", formula: "\\binom{n}{k} = \\frac{n(n-1)\\dots(n-k+1)}{k!}" },
  { id: 24, title: "Absolute value properties", formula: "|ab| = |a||b|" },
  { id: 25, title: "Lineer tenglama yechimi", formula: "ax + b = 0 \\Rightarrow x = -\\frac{b}{a}" },
  { id: 26, title: "Sistema: ikki tenglama", formula: "\\text{Solve } \\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases}" },
  { id: 27, title: "Matrices multiply dimension rule", formula: "A_{m\\times n} B_{n\\times p} = C_{m\\times p}" },
  { id: 28, title: "Determinant (2x2)", formula: "\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc" },
  { id: 29, title: "Inverse (2x2)", formula: "A^{-1} = \\frac{1}{ad-bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}" },
  { id: 30, title: "Roots of unity", formula: "z^n = 1 \\Rightarrow z_k = e^{2\\pi i k / n}" }
];

const geometryFormulas: Formula[] = [
  { id: 101, title: "Pifagor teoremasi", formula: "a^2 + b^2 = c^2" },
  { id: 102, title: "To'rtburchak yuzasi", formula: "S = a \\cdot b" },
  { id: 103, title: "Kvadrat yuzasi", formula: "S = a^2" },
  { id: 104, title: "Doira yuzasi", formula: "S = \\pi r^2" },
  { id: 105, title: "Doira perimetri", formula: "P = 2\\pi r" },
  { id: 106, title: "Aylana (sector) yuzasi", formula: "S_{sector} = \\frac{1}{2} r^2 \\theta (\\text{rad})" },
  { id: 107, title: "Uchburchak yuzasi (1/2 base*height)", formula: "S = \\frac{1}{2} b h" },
  { id: 108, title: "Heron's formula (triangle area)", formula: "S = \\sqrt{p(p-a)(p-b)(p-c)}" },
  { id: 109, title: "Teng yonli uchburchak: balandlik", formula: "h = \\frac{2S}{a}" },
  { id: 110, title: "Burchak orasidagi formulalar (sin)", formula: "Law of sines: \\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}" },
  { id: 111, title: "Kosinuslar teoremasi", formula: "c^2 = a^2 + b^2 - 2ab\\cos C" },
  { id: 112, title: "Parallelogram area", formula: "S = base \\cdot height" },
  { id: 113, title: "Trapetsiya yuzasi", formula: "S = \\frac{(a+b)h}{2}" },
  { id: 114, title: "Doira segment yuzasi", formula: "S = \\frac{r^2}{2}(\\theta - \\sin\\theta)" },
  { id: 115, title: "Chord length", formula: "l = 2r\\sin(\\frac{\\theta}{2})" },
  { id: 116, title: "Polygon internal angle sum", formula: "S = (n-2)\\cdot 180^\\circ" },
  { id: 117, title: "Regular polygon area", formula: "S = \\frac{1}{4} n s^2 \\cot(\\pi/n)" },
  { id: 118, title: "Circle arc length", formula: "L = r \\theta" },
  { id: 119, title: "Sphere surface area", formula: "S = 4\\pi r^2" },
  { id: 120, title: "Sphere volume", formula: "V = \\frac{4}{3}\\pi r^3" },
  { id: 121, title: "Cylinder volume", formula: "V = \\pi r^2 h" },
  { id: 122, title: "Cone volume", formula: "V = \\frac{1}{3} \\pi r^2 h" },
  { id: 123, title: "Rectangular prism volume", formula: "V = a b c" },
  { id: 124, title: "Distance between two points", formula: "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}" },
  { id: 125, title: "Midpoint formula", formula: "M = \\left( \\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2} \\right)" },
  { id: 126, title: "Slope of a line", formula: "m = \\frac{y_2 - y_1}{x_2 - x_1}" },
  { id: 127, title: "Equation of a circle", formula: "(x - h)^2 + (y - k)^2 = r^2" },
  { id: 128, title: "Perimeter of regular polygon", formula: "P = n \\cdot s" },
  { id: 129, title: "Area of ellipse", formula: "S = \\pi a b" },
  { id: 130, title: "Volume of frustum", formula: "V = \\frac{1}{3}\\pi h (r_1^2 + r_1 r_2 + r_2^2)" }
];

export default function Formulas() {
  const [tab, setTab] = useState<"algebra" | "geometry">("algebra");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const formulas = useMemo(() => {
    const list = tab === "algebra" ? algebraFormulas : geometryFormulas;
    if (!query.trim()) return list;
    const q = query.toLowerCase();
    return list.filter((f) => f.title.toLowerCase().includes(q) || f.formula.toLowerCase().includes(q));
  }, [tab, query]);

  const copyToClipboard = async (text: string, id: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch (e) {
      // ignore copy errors silently
      console.warn("Clipboard error", e);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <section className="py-6 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold">Formulalar</h1>
              <p className="text-gray-600">Algebra va geometriya formulalari — nusxa olish tugmasi bilan</p>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant={tab === "algebra" ? "default" : "outline"} onClick={() => setTab("algebra")}>Algebra</Button>
              <Button variant={tab === "geometry" ? "default" : "outline"} onClick={() => setTab("geometry")}>Geometriya</Button>
            </div>
          </div>

          <div className="mb-6">
            <Input placeholder="Formulada yoki nomda qidirish..." value={query} onChange={(e:any) => setQuery(e.target.value)} />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {formulas.map((f) => (
              <Card key={f.id} className="bg-white/90">
                <CardHeader>
                  <CardTitle className="text-base">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-700 mb-4 break-words">
                    <code>{f.formula}</code>
                  </div>
                  <div className="flex justify-end">
                    <Button size="sm" onClick={() => copyToClipboard(f.formula, f.id)} className="flex items-center space-x-2">
                      {copiedId === f.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedId === f.id ? "Nusxa olindi" : "Nusxa olish"}</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}




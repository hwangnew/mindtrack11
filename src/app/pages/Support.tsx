import {
  Phone,
  MessageCircle,
  Hospital,
  Users,
  MapPin,
  Clock,
  ExternalLink,
  AlertCircle,
  Heart,
  HeartHandshake,
  Globe,
  Brain,
} from "lucide-react";

const emergencyServices = [
  {
    name: "자살예방 상담전화",
    number: "1393",
    description: "24시간 자살 위기 상담 및 예방 서비스",
    hours: "24시간 연중무휴",
    type: "긴급",
  },
  {
    name: "정신건강 위기상담전화",
    number: "1577-0199",
    description: "정신건강 관련 위기 상담 및 정보 제공",
    hours: "24시간 연중무휴",
    type: "긴급",
  },
  {
    name: "청소년 상담전화",
    number: "1388",
    description: "청소년 및 부모를 위한 상담 서비스",
    hours: "24시간 연중무휴",
    type: "청소년",
  },
  {
    name: "생명의 전화",
    number: "1588-9191",
    description: "자살 예방 및 심리적 위기 상담",
    hours: "24시간 연중무휴",
    type: "긴급",
  },
];

const professionalServices = [
  {
    name: "정신건강복지센터",
    description: "전국 시군구별 무료 정신건강 상담 및 사례관리",
    contact: "지역번호 + 1577-0199",
    website: "www.mohw.go.kr",
    features: ["무료 상담", "사례관리", "치료 연계"],
  },
  {
    name: "청년 마음건강 바우처",
    description: "만 19-34세 청년 대상 심리상담 서비스 지원",
    contact: "129 (보건복지상담센터)",
    website: "www.bokjiro.go.kr",
    features: ["상담비 지원", "최대 10회", "소득기준 적용"],
  },
  {
    name: "대학생 상담센터",
    description: "대학교 내 무료 심리상담 서비스",
    contact: "소속 대학 상담센터",
    website: "각 대학 홈페이지",
    features: ["무료", "비밀보장", "학업 및 진로 상담"],
  },
  {
    name: "국립정신건강센터",
    description: "정신건강 전문 치료 및 연구 기관",
    contact: "02-2204-0114",
    website: "www.ncmh.go.kr",
    features: ["전문 치료", "입원 치료", "교육 프로그램"],
  },
];

const onlineResources = [
  {
    name: "마음건강 자가검진",
    description: "온라인 정신건강 자가진단 도구",
    url: "https://www.blutouch.net",
    icon: Brain,
  },
  {
    name: "카카오톡 마음날씨",
    description: "AI 기반 감정 일기 및 심리 상담 챗봇",
    url: "카카오톡 검색",
    icon: MessageCircle,
  },
  {
    name: "정신건강정보포털",
    description: "정신건강 관련 종합 정보 제공",
    url: "www.mentalhealth.go.kr",
    icon: Globe,
  },
];

export function Support() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          <HeartHandshake className="w-8 h-8 text-rose-600" />
          도움 센터
        </h1>
        <p className="text-gray-600">
          혼자 고민하지 마세요. 전문가의 도움이 항상 준비되어 있습니다.
        </p>
      </div>

      {/* Emergency Banner */}
      <Card className="mb-8 border-rose-500 bg-gradient-to-r from-rose-500 to-pink-500 border-2">
        <CardContent className="p-8">
          <div className="text-center text-white">
            <AlertCircle className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">지금 위기 상황이신가요?</h2>
            <p className="text-rose-100 mb-6">
              자살 생각이 들거나 심각한 정신적 위기에 처해 있다면
              <br />
              즉시 아래 번호로 전화하세요. 24시간 도움을 받을 수 있습니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1393">
                <Button size="lg" variant="secondary" className="gap-2 w-full sm:w-auto">
                  <Phone className="w-5 h-5" />
                  자살예방상담: 1393
                </Button>
              </a>
              <a href="tel:1577-0199">
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2 w-full sm:w-auto"
                >
                  <Phone className="w-5 h-5" />
                  정신건강상담: 1577-0199
                </Button>
              </a>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Services */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Phone className="w-6 h-6 text-rose-600" />
          긴급 상담 전화
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {emergencyServices.map((service, index) => (
            <Card key={index} className="border-2 hover:border-rose-300 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{service.name}</CardTitle>
                    <Badge
                      className={
                        service.type === "긴급"
                          ? "bg-rose-600"
                          : "bg-blue-600"
                      }
                    >
                      {service.type}
                    </Badge>
                  </div>
                  <a href={`tel:${service.number}`}>
                    <Button size="lg" className="gap-2 bg-rose-600 hover:bg-rose-700">
                      <Phone className="w-5 h-5" />
                      {service.number}
                    </Button>
                  </a>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-2">{service.description}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  {service.hours}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Professional Services */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Hospital className="w-6 h-6 text-indigo-600" />
          전문 지원 기관
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {professionalServices.map((service, index) => (
            <Card key={index} className="border-2 hover:border-indigo-300 transition-colors">
              <CardHeader>
                <CardTitle className="text-lg">{service.name}</CardTitle>
                <p className="text-sm text-gray-600">{service.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-sm mb-2">
                    <Phone className="w-4 h-4 text-indigo-600" />
                    <span className="font-medium">{service.contact}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className="w-4 h-4 text-indigo-600" />
                    <span className="text-gray-600">{service.website}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, idx) => (
                    <Badge key={idx} variant="outline" className="bg-indigo-50">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Online Resources */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Globe className="w-6 h-6 text-purple-600" />
          온라인 자원
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {onlineResources.map((resource, index) => (
            <Card key={index} className="border-2 hover:border-purple-300 transition-colors">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                  <resource.icon className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{resource.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{resource.description}</p>
                <Button variant="outline" className="w-full gap-2 group">
                  방문하기
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Local Resources */}
      <Card className="mb-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            지역 정신건강복지센터 찾기
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            전국 시군구마다 무료 정신건강 상담 서비스를 제공하는 정신건강복지센터가 있습니다.
            거주지역 센터를 찾아 상담을 받을 수 있습니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button className="gap-2">
              <MapPin className="w-4 h-4" />
              내 지역 센터 찾기
            </Button>
            <Button variant="outline" className="gap-2">
              <Phone className="w-4 h-4" />
              대표전화: 1577-0199
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* When to Seek Help */}
      <Card className="border-amber-200 bg-amber-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-amber-600" />
            도움이 필요한 시점
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            다음과 같은 증상이 2주 이상 지속되거나 일상생활에 지장을 준다면 전문가 상담을 권장합니다:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>지속적인 우울감, 슬픔, 무기력</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>심한 불안, 공황 발작</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>수면 장애, 식욕 변화</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>극심한 사회적 고립</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>자살 또는 자해 생각</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-1">•</span>
              <span>약물이나 알코올 남용</span>
            </li>
          </ul>
          <div className="mt-6 p-4 bg-white rounded-lg border border-amber-200">
            <p className="font-medium text-gray-900">
              도움을 요청하는 것은 약함이 아니라 용기입니다. 💪
            </p>
            <p className="text-sm text-gray-600 mt-1">
              전문가의 도움으로 많은 사람들이 회복하고 있습니다.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
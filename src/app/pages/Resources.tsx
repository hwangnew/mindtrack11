import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  BookOpen,
  Search,
  Heart,
  Brain,
  Users,
  Wind,
  Lightbulb,
  AlertCircle,
  ExternalLink,
  Clock,
} from "lucide-react";
import { useState } from "react";

const articles = {
  depression: [
    {
      id: 1,
      title: "우울증이란 무엇인가?",
      description: "우울증의 정의, 증상, 그리고 극복 방법에 대한 전문가 가이드",
      readTime: "8분",
      category: "기초 지식",
    },
    {
      id: 2,
      title: "우울할 때 도움이 되는 5가지 습관",
      description: "일상에서 실천할 수 있는 작은 변화들",
      readTime: "5분",
      category: "실천 가이드",
    },
    {
      id: 3,
      title: "우울증과 수면의 관계",
      description: "수면 패턴이 정신건강에 미치는 영향",
      readTime: "6분",
      category: "전문 지식",
    },
  ],
  isolation: [
    {
      id: 4,
      title: "사회적 고립 극복하기",
      description: "고립감을 느낄 때 시도해볼 수 있는 실천 방법",
      readTime: "7분",
      category: "실천 가이드",
    },
    {
      id: 5,
      title: "혼자여도 괜찮아",
      description: "고독과 외로움의 차이, 그리고 나만의 시간 즐기기",
      readTime: "5분",
      category: "심리 이해",
    },
    {
      id: 6,
      title: "온라인 커뮤니티 활용법",
      description: "안전하고 건강한 온라인 관계 맺기",
      readTime: "4분",
      category: "실천 가이드",
    },
  ],
  coping: [
    {
      id: 7,
      title: "위기 상황 대처법",
      description: "자살 충동이 들 때 즉시 실천할 수 있는 방법",
      readTime: "10분",
      category: "위기 대응",
      urgent: true,
    },
    {
      id: 8,
      title: "불안 발작 시 호흡법",
      description: "패닉이나 불안 발작 시 즉각 사용할 수 있는 호흡 기법",
      readTime: "3분",
      category: "위기 대응",
    },
    {
      id: 9,
      title: "부정적 생각 패턴 바꾸기",
      description: "인지행동치료 기반의 사고 전환 방법",
      readTime: "12분",
      category: "전문 기법",
    },
  ],
  wellness: [
    {
      id: 10,
      title: "마음챙김 명상 시작하기",
      description: "초보자를 위한 5분 명상 가이드",
      readTime: "5분",
      category: "명상/이완",
    },
    {
      id: 11,
      title: "감사 일기의 힘",
      description: "감사 실천이 정신건강에 미치는 긍정적 효과",
      readTime: "6분",
      category: "실천 가이드",
    },
    {
      id: 12,
      title: "스트레스 관리 전략",
      description: "일상에서 스트레스를 효과적으로 관리하는 방법",
      readTime: "8분",
      category: "스트레스 관리",
    },
  ],
  professional: [
    {
      id: 13,
      title: "상담이 필요한 시점은?",
      description: "전문가 도움이 필요한 신호와 상담 받는 방법",
      readTime: "7분",
      category: "전문 치료",
    },
    {
      id: 14,
      title: "정신과 치료에 대한 오해와 진실",
      description: "약물 치료와 심리 상담에 대한 정확한 정보",
      readTime: "10분",
      category: "전문 치료",
    },
    {
      id: 15,
      title: "나에게 맞는 상담사 찾기",
      description: "효과적인 심리 상담을 위한 상담사 선택 가이드",
      readTime: "6분",
      category: "전문 치료",
    },
  ],
};

export function Resources() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          <BookOpen className="w-8 h-8 text-indigo-600" />
          정보 아카이브
        </h1>
        <p className="text-gray-600">
          정신건강에 대한 신뢰할 수 있는 정보와 가이드를 제공합니다
        </p>
      </div>

      {/* Search */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="관심 있는 주제를 검색하세요..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Featured Alert */}
      <Card className="mb-8 border-rose-200 bg-rose-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-medium text-rose-900 mb-1">위기 상황 대처법</p>
              <p className="text-sm text-rose-700 mb-3">
                자살 생각이 들거나 심각한 위기 상황에 있다면 즉시 전문가의 도움을 받으세요.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-rose-600">자살예방상담: 1393</Badge>
                <Badge className="bg-rose-600">정신건강상담: 1577-0199</Badge>
                <Badge className="bg-rose-600">청소년상담: 1388</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content Tabs */}
      <Tabs defaultValue="depression" className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-5">
          <TabsTrigger value="depression" className="gap-2">
            <Brain className="w-4 h-4" />
            <span className="hidden sm:inline">우울</span>
          </TabsTrigger>
          <TabsTrigger value="isolation" className="gap-2">
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">고립</span>
          </TabsTrigger>
          <TabsTrigger value="coping" className="gap-2">
            <AlertCircle className="w-4 h-4" />
            <span className="hidden sm:inline">위기대처</span>
          </TabsTrigger>
          <TabsTrigger value="wellness" className="gap-2">
            <Wind className="w-4 h-4" />
            <span className="hidden sm:inline">웰빙</span>
          </TabsTrigger>
          <TabsTrigger value="professional" className="gap-2">
            <Heart className="w-4 h-4" />
            <span className="hidden sm:inline">전문치료</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="depression" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.depression.map((article) => (
              <Card
                key={article.id}
                className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-indigo-200"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline">{article.category}</Badge>
                    <div className="flex items-center gap-1 text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span className="text-xs">{article.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{article.description}</p>
                  <div className="flex items-center text-indigo-600 text-sm font-medium">
                    읽기 <ExternalLink className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="isolation" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.isolation.map((article) => (
              <Card
                key={article.id}
                className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-purple-200"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline">{article.category}</Badge>
                    <div className="flex items-center gap-1 text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span className="text-xs">{article.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{article.description}</p>
                  <div className="flex items-center text-purple-600 text-sm font-medium">
                    읽기 <ExternalLink className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="coping" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.coping.map((article) => (
              <Card
                key={article.id}
                className={`hover:shadow-lg transition-shadow cursor-pointer border-2 ${
                  article.urgent
                    ? "border-rose-200 bg-rose-50"
                    : "hover:border-rose-200"
                }`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge
                      variant="outline"
                      className={article.urgent ? "bg-rose-600 text-white" : ""}
                    >
                      {article.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span className="text-xs">{article.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{article.description}</p>
                  <div className="flex items-center text-rose-600 text-sm font-medium">
                    읽기 <ExternalLink className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="wellness" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.wellness.map((article) => (
              <Card
                key={article.id}
                className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-green-200"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline">{article.category}</Badge>
                    <div className="flex items-center gap-1 text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span className="text-xs">{article.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{article.description}</p>
                  <div className="flex items-center text-green-600 text-sm font-medium">
                    읽기 <ExternalLink className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="professional" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.professional.map((article) => (
              <Card
                key={article.id}
                className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-200"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline">{article.category}</Badge>
                    <div className="flex items-center gap-1 text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span className="text-xs">{article.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{article.description}</p>
                  <div className="flex items-center text-blue-600 text-sm font-medium">
                    읽기 <ExternalLink className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Disclaimer */}
      <Card className="mt-8 border-gray-300">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-gray-900 mb-1">안내사항</p>
              <p className="text-sm text-gray-600">
                이 정보들은 교육 목적으로 제공되며, 전문적인 의료 조언, 진단 또는 치료를
                대체하지 않습니다. 심각한 정신건강 문제가 의심되는 경우 반드시 자격을 갖춘
                정신건강 전문가와 상담하시기 바랍니다.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Moon,
  Utensils,
  Activity,
  Heart,
  AlertCircle,
  CheckCircle2,
  Calendar,
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

// Mock data
const sleepData = [
  { date: "4/1", hours: 7.5, quality: 3 },
  { date: "4/2", hours: 6.0, quality: 2 },
  { date: "4/3", hours: 8.0, quality: 3 },
  { date: "4/4", hours: 5.5, quality: 1 },
  { date: "4/5", hours: 7.0, quality: 3 },
  { date: "4/6", hours: 7.5, quality: 3 },
  { date: "4/7", hours: 8.0, quality: 3 },
];

const mealData = [
  { date: "4/1", count: 3, appetite: 3 },
  { date: "4/2", count: 2, appetite: 2 },
  { date: "4/3", count: 3, appetite: 3 },
  { date: "4/4", count: 2, appetite: 2 },
  { date: "4/5", count: 3, appetite: 3 },
  { date: "4/6", count: 2, appetite: 2 },
  { date: "4/7", count: 3, appetite: 3 },
];

const activityData = [
  { date: "4/1", minutes: 30, steps: 5000 },
  { date: "4/2", minutes: 0, steps: 2000 },
  { date: "4/3", minutes: 45, steps: 7000 },
  { date: "4/4", minutes: 20, steps: 3000 },
  { date: "4/5", minutes: 30, steps: 5000 },
  { date: "4/6", minutes: 0, steps: 1500 },
  { date: "4/7", minutes: 60, steps: 8000 },
];

const moodData = [
  { date: "4/1", mood: 7, anxiety: 3 },
  { date: "4/2", mood: 5, anxiety: 6 },
  { date: "4/3", mood: 8, anxiety: 2 },
  { date: "4/4", mood: 4, anxiety: 7 },
  { date: "4/5", mood: 7, anxiety: 4 },
  { date: "4/6", mood: 6, anxiety: 5 },
  { date: "4/7", mood: 8, anxiety: 3 },
];

export function Report() {
  const [timeRange, setTimeRange] = useState("week");

  // Calculate averages and trends
  const avgSleep = sleepData.reduce((sum, d) => sum + d.hours, 0) / sleepData.length;
  const avgMeals = mealData.reduce((sum, d) => sum + d.count, 0) / mealData.length;
  const avgActivity = activityData.reduce((sum, d) => sum + d.minutes, 0) / activityData.length;
  const avgMood = moodData.reduce((sum, d) => sum + d.mood, 0) / moodData.length;

  const sleepTrend = sleepData[sleepData.length - 1].hours > sleepData[0].hours;
  const moodTrend = moodData[moodData.length - 1].mood > moodData[0].mood;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
              <TrendingUp className="w-8 h-8 text-indigo-600" />
              리포트
            </h1>
            <p className="text-gray-600">당신의 생활 패턴을 시각화하여 보여드립니다</p>
          </div>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">최근 7일</SelectItem>
              <SelectItem value="month">최근 30일</SelectItem>
              <SelectItem value="3months">최근 3개월</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Moon className="w-5 h-5 text-indigo-600" />
              {sleepTrend ? (
                <TrendingUp className="w-5 h-5 text-green-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-600" />
              )}
            </div>
            <p className="text-sm text-gray-600 mb-1">평균 수면</p>
            <p className="text-2xl font-bold text-gray-900">
              {avgSleep.toFixed(1)}시간
            </p>
            <p className={`text-sm mt-1 ${sleepTrend ? "text-green-600" : "text-red-600"}`}>
              {sleepTrend ? "증가 추세" : "감소 추세"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Utensils className="w-5 h-5 text-orange-600" />
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm text-gray-600 mb-1">평균 식사</p>
            <p className="text-2xl font-bold text-gray-900">
              {avgMeals.toFixed(1)}회
            </p>
            <p className="text-sm text-gray-600 mt-1">목표: 3회</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-5 h-5 text-green-600" />
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm text-gray-600 mb-1">평균 활동</p>
            <p className="text-2xl font-bold text-gray-900">
              {avgActivity.toFixed(0)}분
            </p>
            <p className="text-sm text-gray-600 mt-1">주 4회 달성</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Heart className="w-5 h-5 text-pink-600" />
              {moodTrend ? (
                <TrendingUp className="w-5 h-5 text-green-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-600" />
              )}
            </div>
            <p className="text-sm text-gray-600 mb-1">평균 기분</p>
            <p className="text-2xl font-bold text-gray-900">
              {avgMood.toFixed(1)}/10
            </p>
            <p className={`text-sm mt-1 ${moodTrend ? "text-green-600" : "text-red-600"}`}>
              {moodTrend ? "개선됨" : "주의 필요"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Insights */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-indigo-600" />
            주요 인사이트
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-green-900">잘 하고 있어요!</p>
                <p className="text-sm text-green-700">
                  이번 주 7일 연속 기록을 달성했습니다. 꾸준한 자기 관리가 정신건강에 큰 도움이 됩니다.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-yellow-900">개선 권장</p>
                <p className="text-sm text-yellow-700">
                  수면 시간이 불규칙합니다. 일정한 수면 패턴을 유지하면 기분과 에너지 수준이 개선될 수 있습니다.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-blue-900">긍정적 패턴</p>
                <p className="text-sm text-blue-700">
                  운동한 날에 기분 점수가 평균 1.5점 높습니다. 신체 활동이 정신건강에 긍정적 영향을 주고 있습니다.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <Tabs defaultValue="sleep" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sleep">수면</TabsTrigger>
          <TabsTrigger value="meals">식사</TabsTrigger>
          <TabsTrigger value="activity">활동</TabsTrigger>
          <TabsTrigger value="mood">기분</TabsTrigger>
        </TabsList>

        <TabsContent value="sleep">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Moon className="w-5 h-5 text-indigo-600" />
                수면 시간 추이
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={sleepData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="hours"
                    stroke="#4f46e5"
                    strokeWidth={2}
                    name="수면 시간"
                  />
                </LineChart>
              </ResponsiveContainer>
              
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">수면 품질 분포</p>
                <div className="flex gap-4">
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    좋음: 5일
                  </Badge>
                  <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                    보통: 1일
                  </Badge>
                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                    나쁨: 1일
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="meals">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Utensils className="w-5 h-5 text-orange-600" />
                식사 횟수 추이
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mealData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#f97316" name="식사 횟수" />
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">식사 규칙성</p>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">3회 식사</p>
                    <p className="text-lg font-semibold text-gray-900">4일</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">2회 식사</p>
                    <p className="text-lg font-semibold text-gray-900">3일</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">평균 식욕</p>
                    <p className="text-lg font-semibold text-gray-900">2.6/3</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-green-600" />
                활동량 추이
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="minutes"
                    stroke="#16a34a"
                    fill="#86efac"
                    name="운동 시간 (분)"
                  />
                </AreaChart>
              </ResponsiveContainer>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">총 운동 시간</p>
                    <p className="text-lg font-semibold text-gray-900">185분</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">운동한 날</p>
                    <p className="text-lg font-semibold text-gray-900">5일</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">평균 걸음 수</p>
                    <p className="text-lg font-semibold text-gray-900">4,500</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mood">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-600" />
                기분 & 불안 수준 추이
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={moodData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="mood"
                    stroke="#ec4899"
                    strokeWidth={2}
                    name="기분 (높을수록 좋음)"
                  />
                  <Line
                    type="monotone"
                    dataKey="anxiety"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    name="불안 (낮을수록 좋음)"
                  />
                </LineChart>
              </ResponsiveContainer>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-3">감정 패턴 분석</p>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-700">
                    • 기분 점수가 상승 추세입니다 (4 → 8)
                  </p>
                  <p className="text-gray-700">
                    • 불안 수준이 감소하고 있습니다 (평균 4.3/10)
                  </p>
                  <p className="text-gray-700">
                    • 운동한 날에 기분이 더 좋은 경향이 있습니다
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

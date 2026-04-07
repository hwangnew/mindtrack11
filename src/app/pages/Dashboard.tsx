import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Moon,
  Utensils,
  Activity,
  Heart,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  PenLine,
  ArrowRight,
  Calendar,
  Smile,
  Meh,
  Frown,
} from "lucide-react";
import { Progress } from "../components/ui/progress";

export function Dashboard() {
  // Mock data - in real app this would come from state management or API
  const todayStats = {
    sleep: { hours: 7.5, quality: "good", recorded: true },
    meals: { count: 2, target: 3, recorded: true },
    exercise: { minutes: 30, recorded: true },
    mood: { level: "good", recorded: true },
    journalWritten: false,
  };

  const weekStreak = 5;
  
  const recentAlerts = [
    {
      id: 1,
      type: "warning",
      message: "지난 3일간 수면 시간이 평균보다 2시간 적습니다",
      date: "2일 전",
    },
  ];

  const weeklyProgress = {
    sleepDays: 6,
    mealsDays: 7,
    exerciseDays: 4,
    journalDays: 5,
    totalDays: 7,
  };

  const getMoodIcon = (level: string) => {
    switch (level) {
      case "good":
        return <Smile className="w-5 h-5 text-green-600" />;
      case "neutral":
        return <Meh className="w-5 h-5 text-yellow-600" />;
      case "bad":
        return <Frown className="w-5 h-5 text-red-600" />;
      default:
        return <Meh className="w-5 h-5 text-gray-400" />;
    }
  };

  const getMoodColor = (level: string) => {
    switch (level) {
      case "good":
        return "bg-green-50 text-green-700 border-green-200";
      case "neutral":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case "bad":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">대시보드</h1>
        <p className="text-gray-600">
          오늘도 당신의 마음을 돌보는 시간입니다. 잘 하고 계세요! 💙
        </p>
      </div>

      {/* Alerts Section */}
      {recentAlerts.length > 0 && (
        <Card className="mb-6 border-yellow-200 bg-yellow-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-medium text-yellow-900">주의 필요</p>
                <p className="text-sm text-yellow-800 mt-1">
                  {recentAlerts[0].message}
                </p>
              </div>
              <Link to="/report">
                <Button size="sm" variant="outline" className="flex-shrink-0">
                  자세히 보기
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Streak Card */}
      <Card className="mb-6 bg-gradient-to-r from-indigo-500 to-purple-500 border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between text-white">
            <div>
              <p className="text-indigo-100 mb-1">연속 기록</p>
              <p className="text-4xl font-bold">{weekStreak}일</p>
            </div>
            <div className="text-right">
              <Calendar className="w-12 h-12 text-indigo-200 mb-2 ml-auto" />
              <p className="text-sm text-indigo-100">계속 기록해주세요!</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Sleep Card */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-600">수면</CardTitle>
              <Moon className="w-5 h-5 text-indigo-600" />
            </div>
          </CardHeader>
          <CardContent>
            {todayStats.sleep.recorded ? (
              <>
                <p className="text-2xl font-bold text-gray-900">
                  {todayStats.sleep.hours}시간
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-600">기록됨</span>
                </div>
              </>
            ) : (
              <Link to="/track">
                <Button variant="outline" size="sm" className="w-full mt-2">
                  기록하기
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>

        {/* Meals Card */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-600">식사</CardTitle>
              <Utensils className="w-5 h-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            {todayStats.meals.recorded ? (
              <>
                <p className="text-2xl font-bold text-gray-900">
                  {todayStats.meals.count}/{todayStats.meals.target}회
                </p>
                <Progress
                  value={(todayStats.meals.count / todayStats.meals.target) * 100}
                  className="mt-2 h-2"
                />
              </>
            ) : (
              <Link to="/track">
                <Button variant="outline" size="sm" className="w-full mt-2">
                  기록하기
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>

        {/* Exercise Card */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-600">활동</CardTitle>
              <Activity className="w-5 h-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            {todayStats.exercise.recorded ? (
              <>
                <p className="text-2xl font-bold text-gray-900">
                  {todayStats.exercise.minutes}분
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-600">기록됨</span>
                </div>
              </>
            ) : (
              <Link to="/track">
                <Button variant="outline" size="sm" className="w-full mt-2">
                  기록하기
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>

        {/* Mood Card */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-600">기분</CardTitle>
              <Heart className="w-5 h-5 text-pink-600" />
            </div>
          </CardHeader>
          <CardContent>
            {todayStats.mood.recorded ? (
              <>
                <div className="flex items-center gap-2">
                  {getMoodIcon(todayStats.mood.level)}
                  <p className="text-2xl font-bold text-gray-900">좋음</p>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-600">기록됨</span>
                </div>
              </>
            ) : (
              <Link to="/track">
                <Button variant="outline" size="sm" className="w-full mt-2">
                  기록하기
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PenLine className="w-5 h-5" />
              빠른 작업
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link to="/track" className="block">
              <Button variant="outline" className="w-full justify-between">
                <span>오늘의 습관 기록하기</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/journal" className="block">
              <Button variant="outline" className="w-full justify-between">
                <span className="flex items-center gap-2">
                  감정 일기 작성하기
                  {!todayStats.journalWritten && (
                    <Badge variant="destructive" className="ml-2">
                      미작성
                    </Badge>
                  )}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/assessment" className="block">
              <Button variant="outline" className="w-full justify-between">
                <span>주간 자가진단 받기</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Weekly Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              이번 주 진행상황
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">수면 기록</span>
                <span className="font-medium">
                  {weeklyProgress.sleepDays}/{weeklyProgress.totalDays}일
                </span>
              </div>
              <Progress
                value={(weeklyProgress.sleepDays / weeklyProgress.totalDays) * 100}
                className="h-2"
              />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">식사 기록</span>
                <span className="font-medium">
                  {weeklyProgress.mealsDays}/{weeklyProgress.totalDays}일
                </span>
              </div>
              <Progress
                value={(weeklyProgress.mealsDays / weeklyProgress.totalDays) * 100}
                className="h-2"
              />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">운동 기록</span>
                <span className="font-medium">
                  {weeklyProgress.exerciseDays}/{weeklyProgress.totalDays}일
                </span>
              </div>
              <Progress
                value={(weeklyProgress.exerciseDays / weeklyProgress.totalDays) * 100}
                className="h-2"
              />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">감정 일기</span>
                <span className="font-medium">
                  {weeklyProgress.journalDays}/{weeklyProgress.totalDays}일
                </span>
              </div>
              <Progress
                value={(weeklyProgress.journalDays / weeklyProgress.totalDays) * 100}
                className="h-2"
              />
            </div>
            <Link to="/report" className="block">
              <Button variant="link" className="w-full mt-2">
                전체 리포트 보기 <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

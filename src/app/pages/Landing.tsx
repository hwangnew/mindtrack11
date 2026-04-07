import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Heart, Brain, TrendingUp, Shield, Calendar, Bell } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";

export function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                MindTrack
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              당신의 마음,
              <br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                스스로 돌보세요
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              정신건강 자가진단부터 일상 습관 트래킹까지.
              <br />
              당신의 웰빙을 위한 디지털 파트너입니다.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/assessment">
                <Button size="lg" className="w-full sm:w-auto gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                  <Brain className="w-5 h-5" />
                  지금 자가진단 시작하기
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  대시보드 둘러보기
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </header>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            MindTrack이 제공하는 기능
          </h2>
          <p className="text-gray-600">
            과학적 검증 도구 기반의 자기 이해부터 일상 습관 개선까지
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-2 border-indigo-100 hover:border-indigo-300 transition-colors">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">정신건강 자가진단</h3>
              <p className="text-gray-600">
                우울, 불안, 스트레스 수준을 정기적으로 체크하고 현재 상태를 객관적으로 파악하세요.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-100 hover:border-purple-300 transition-colors">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">일일 습관 트래킹</h3>
              <p className="text-gray-600">
                수면, 식사, 운동, 기분 상태를 매일 기록하고 패턴을 발견하세요.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-pink-100 hover:border-pink-300 transition-colors">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-lg bg-pink-100 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">감정 일기</h3>
              <p className="text-gray-600">
                매일의 감정과 생각을 기록하며 자기 성찰의 시간을 가지세요.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-100 hover:border-blue-300 transition-colors">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">시각화 리포트</h3>
              <p className="text-gray-600">
                주간/월간 변화를 그래프로 확인하고 개선점을 발견하세요.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-rose-100 hover:border-rose-300 transition-colors">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-lg bg-rose-100 flex items-center justify-center mb-4">
                <Bell className="w-6 h-6 text-rose-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">위험 신호 알림</h3>
              <p className="text-gray-600">
                생활 패턴의 급격한 변화 감지 시 알림을 받고 적절한 조치를 취하세요.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-emerald-100 hover:border-emerald-300 transition-colors">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">전문 도움 연결</h3>
              <p className="text-gray-600">
                필요시 전문 상담센터와 위기 지원 서비스로 즉시 연결됩니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card className="bg-gradient-to-r from-indigo-500 to-purple-500 border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              지금 바로 시작하세요
            </h2>
            <p className="text-indigo-100 text-lg mb-8">
              5분이면 충분합니다. 첫 자가진단으로 당신의 현재 상태를 확인해보세요.
            </p>
            <Link to="/assessment">
              <Button size="lg" variant="secondary" className="gap-2">
                <Brain className="w-5 h-5" />
                자가진단 시작하기
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 text-sm">
            <p className="mb-2">
              MindTrack은 전문적인 의료 진단을 대체하지 않습니다.
            </p>
            <p>
              심각한 정신건강 문제가 의심되는 경우 반드시 전문가와 상담하세요.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Label } from "../components/ui/label";
import { Brain, AlertCircle, CheckCircle, ArrowRight, ArrowLeft, Heart } from "lucide-react";
import { Alert, AlertDescription } from "../components/ui/alert";

const questions = [
  {
    id: 1,
    category: "우울",
    question: "지난 2주간 기분이 가라앉거나 우울하거나 희망이 없다고 느낀 적이 있습니까?",
    options: [
      { value: "0", label: "전혀 없음" },
      { value: "1", label: "며칠 동안" },
      { value: "2", label: "1주일 이상" },
      { value: "3", label: "거의 매일" },
    ],
  },
  {
    id: 2,
    category: "우울",
    question: "지난 2주간 평소 하던 일에 대한 흥미나 즐거움이 거의 없었습니까?",
    options: [
      { value: "0", label: "전혀 없음" },
      { value: "1", label: "며칠 동안" },
      { value: "2", label: "1주일 이상" },
      { value: "3", label: "거의 매일" },
    ],
  },
  {
    id: 3,
    category: "불안",
    question: "지난 2주간 불안하거나 초조하거나 긴장된 느낌이 있었습니까?",
    options: [
      { value: "0", label: "전혀 없음" },
      { value: "1", label: "며칠 동안" },
      { value: "2", label: "1주일 이상" },
      { value: "3", label: "거의 매일" },
    ],
  },
  {
    id: 4,
    category: "수면",
    question: "지난 2주간 수면에 문제가 있었습니까? (잠들기 어렵거나, 자주 깨거나, 너무 많이 잠)",
    options: [
      { value: "0", label: "문제 없음" },
      { value: "1", label: "가끔" },
      { value: "2", label: "자주" },
      { value: "3", label: "매일" },
    ],
  },
  {
    id: 5,
    category: "식욕",
    question: "지난 2주간 식욕 변화가 있었습니까? (식욕 감소 또는 과식)",
    options: [
      { value: "0", label: "변화 없음" },
      { value: "1", label: "약간 변화" },
      { value: "2", label: "상당한 변화" },
      { value: "3", label: "매우 심한 변화" },
    ],
  },
  {
    id: 6,
    category: "사회적 고립",
    question: "지난 2주간 다른 사람들과의 접촉이 줄었다고 느낍니까?",
    options: [
      { value: "0", label: "전혀 아님" },
      { value: "1", label: "약간" },
      { value: "2", label: "많이" },
      { value: "3", label: "매우 많이" },
    ],
  },
  {
    id: 7,
    category: "에너지",
    question: "지난 2주간 피곤하거나 에너지가 거의 없다고 느낀 적이 있습니까?",
    options: [
      { value: "0", label: "전혀 없음" },
      { value: "1", label: "며칠 동안" },
      { value: "2", label: "1주일 이상" },
      { value: "3", label: "거의 매일" },
    ],
  },
  {
    id: 8,
    category: "집중력",
    question: "지난 2주간 집중하거나 결정을 내리는 데 어려움이 있었습니까?",
    options: [
      { value: "0", label: "전혀 없음" },
      { value: "1", label: "며칠 동안" },
      { value: "2", label: "1주일 이상" },
      { value: "3", label: "거의 매일" },
    ],
  },
  {
    id: 9,
    category: "자살 생각",
    question: "지난 2주간 자신을 해치거나 죽는 것이 더 낫다는 생각을 한 적이 있습니까?",
    options: [
      { value: "0", label: "전혀 없음" },
      { value: "1", label: "며칠 동안" },
      { value: "2", label: "1주일 이상" },
      { value: "3", label: "거의 매일" },
    ],
  },
];

export function Assessment() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResults = () => {
    const totalScore = Object.values(answers).reduce((sum, val) => sum + parseInt(val), 0);
    const maxScore = questions.length * 3;
    const percentage = (totalScore / maxScore) * 100;

    if (percentage < 30) {
      return {
        level: "낮음",
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200",
        icon: CheckCircle,
        message: "현재 정신건강 상태가 양호한 것으로 보입니다.",
        recommendation: "건강한 생활 습관을 유지하며 일일 기록을 시작해보세요.",
      };
    } else if (percentage < 60) {
      return {
        level: "중간",
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
        borderColor: "border-yellow-200",
        icon: AlertCircle,
        message: "약간의 정신건강 관리가 필요할 수 있습니다.",
        recommendation: "규칙적인 생활 패턴과 자기 관리에 집중하세요. 증상이 지속되면 전문가 상담을 고려하세요.",
      };
    } else {
      return {
        level: "높음",
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200",
        icon: AlertCircle,
        message: "전문적인 도움이 필요할 수 있습니다.",
        recommendation: "가능한 빨리 정신건강 전문가와 상담하시기를 권장합니다. 도움 센터에서 지원 정보를 확인하세요.",
      };
    }
  };

  const currentAnswer = answers[questions[currentQuestion].id];
  const canProceed = currentAnswer !== undefined;

  if (showResults) {
    const results = calculateResults();
    const ResultIcon = results.icon;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <Card className={`border-2 ${results.borderColor}`}>
            <CardHeader className={results.bgColor}>
              <div className="flex items-center justify-center mb-4">
                <ResultIcon className={`w-16 h-16 ${results.color}`} />
              </div>
              <CardTitle className="text-center text-2xl">자가진단 결과</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${results.bgColor} ${results.color} font-semibold mb-4`}>
                  위험도: {results.level}
                </div>
                <p className="text-lg text-gray-700 mb-2">{results.message}</p>
                <p className="text-gray-600">{results.recommendation}</p>
              </div>

              <Alert className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  이 결과는 참고용이며 전문적인 의료 진단을 대체하지 않습니다. 
                  심각한 증상이 있다면 반드시 전문가와 상담하세요.
                </AlertDescription>
              </Alert>

              {/* Crisis Detection */}
              {answers[9] && parseInt(answers[9]) > 0 && (
                <Alert className="mb-6 border-red-300 bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">
                    자살 생각이 감지되었습니다. 즉시 전문적인 도움이 필요합니다.
                    <br />
                    <strong>자살예방 상담전화: 1393</strong> | <strong>정신건강 위기상담: 1577-0199</strong>
                  </AlertDescription>
                </Alert>
              )}

              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Button
                  size="lg"
                  onClick={() => navigate("/dashboard")}
                  className="gap-2"
                >
                  대시보드로 이동
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/support")}
                >
                  도움 센터 보기
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <Brain className="w-7 h-7 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">정신건강 자가진단</h1>
          <p className="text-gray-600">
            지난 2주간의 상태를 솔직하게 답해주세요. 모든 정보는 안전하게 보호됩니다.
          </p>
        </div>

        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="mb-2 flex justify-between text-sm text-gray-600">
              <span>진행률</span>
              <span>{currentQuestion + 1} / {questions.length}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="text-sm text-indigo-600 font-medium mb-2">
              {questions[currentQuestion].category}
            </div>
            <CardTitle className="text-xl leading-relaxed">
              {questions[currentQuestion].question}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <RadioGroup
              value={currentAnswer}
              onValueChange={handleAnswer}
              className="space-y-3"
            >
              {questions[currentQuestion].options.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-3 border border-gray-200 rounded-lg p-4 hover:bg-indigo-50 hover:border-indigo-300 transition-colors cursor-pointer"
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label
                    htmlFor={option.value}
                    className="flex-1 cursor-pointer text-base"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                이전
              </Button>
              <Button
                onClick={handleNext}
                disabled={!canProceed}
                className="gap-2"
              >
                {currentQuestion === questions.length - 1 ? "결과 보기" : "다음"}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

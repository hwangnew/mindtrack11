import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Slider } from "../components/ui/slider";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Moon,
  Sun,
  Utensils,
  Activity,
  Heart,
  Users,
  Smile,
  Meh,
  Frown,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { Calendar } from "../components/ui/calendar";

export function Track() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [sleepData, setSleepData] = useState({
    bedtime: "23:00",
    waketime: "07:30",
    quality: "3",
  });
  const [mealData, setMealData] = useState({
    breakfast: true,
    lunch: false,
    dinner: false,
    appetite: "3",
  });
  const [activityData, setActivityData] = useState({
    exercise: false,
    exerciseMinutes: "30",
    steps: "5000",
    outdoors: false,
  });
  const [moodData, setMoodData] = useState({
    mood: "neutral",
    intensity: [5],
    anxiety: [3],
    social: "2",
  });

  const handleSaveSleep = () => {
    toast.success("수면 기록이 저장되었습니다");
  };

  const handleSaveMeals = () => {
    toast.success("식사 기록이 저장되었습니다");
  };

  const handleSaveActivity = () => {
    toast.success("활동 기록이 저장되었습니다");
  };

  const handleSaveMood = () => {
    toast.success("기분 기록이 저장되었습니다");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">일일 기록</h1>
        <p className="text-gray-600">오늘 하루를 기록해주세요</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar Sidebar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>날짜 선택</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              className="rounded-md border"
            />
            <div className="mt-4 p-3 bg-indigo-50 rounded-lg">
              <p className="text-sm text-indigo-900 font-medium">
                선택한 날짜
              </p>
              <p className="text-lg font-semibold text-indigo-700">
                {selectedDate.toLocaleDateString("ko-KR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Tracking Forms */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="sleep" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="sleep" className="gap-2">
                <Moon className="w-4 h-4" />
                <span className="hidden sm:inline">수면</span>
              </TabsTrigger>
              <TabsTrigger value="meals" className="gap-2">
                <Utensils className="w-4 h-4" />
                <span className="hidden sm:inline">식사</span>
              </TabsTrigger>
              <TabsTrigger value="activity" className="gap-2">
                <Activity className="w-4 h-4" />
                <span className="hidden sm:inline">활동</span>
              </TabsTrigger>
              <TabsTrigger value="mood" className="gap-2">
                <Heart className="w-4 h-4" />
                <span className="hidden sm:inline">기분</span>
              </TabsTrigger>
            </TabsList>

            {/* Sleep Tab */}
            <TabsContent value="sleep">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Moon className="w-5 h-5 text-indigo-600" />
                    수면 기록
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="bedtime">취침 시간</Label>
                      <div className="flex items-center gap-2">
                        <Moon className="w-4 h-4 text-gray-400" />
                        <Input
                          id="bedtime"
                          type="time"
                          value={sleepData.bedtime}
                          onChange={(e) =>
                            setSleepData({ ...sleepData, bedtime: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="waketime">기상 시간</Label>
                      <div className="flex items-center gap-2">
                        <Sun className="w-4 h-4 text-gray-400" />
                        <Input
                          id="waketime"
                          type="time"
                          value={sleepData.waketime}
                          onChange={(e) =>
                            setSleepData({ ...sleepData, waketime: e.target.value })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-indigo-50 rounded-lg">
                    <p className="text-sm text-indigo-900 mb-1">예상 수면 시간</p>
                    <p className="text-2xl font-bold text-indigo-700">8.5시간</p>
                  </div>

                  <div className="space-y-3">
                    <Label>수면 만족도</Label>
                    <RadioGroup
                      value={sleepData.quality}
                      onValueChange={(value) =>
                        setSleepData({ ...sleepData, quality: value })
                      }
                    >
                      <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3">
                        <RadioGroupItem value="1" id="sleep-bad" />
                        <Label htmlFor="sleep-bad" className="flex-1 cursor-pointer">
                          나쁨 (자주 깸, 숙면 못함)
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3">
                        <RadioGroupItem value="2" id="sleep-fair" />
                        <Label htmlFor="sleep-fair" className="flex-1 cursor-pointer">
                          보통
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3">
                        <RadioGroupItem value="3" id="sleep-good" />
                        <Label htmlFor="sleep-good" className="flex-1 cursor-pointer">
                          좋음 (숙면, 개운함)
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Button onClick={handleSaveSleep} className="w-full gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    수면 기록 저장
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Meals Tab */}
            <TabsContent value="meals">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-orange-600" />
                    식사 기록
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <Label>식사 여부</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between border border-gray-200 rounded-lg p-3">
                        <Label htmlFor="breakfast" className="cursor-pointer">
                          아침
                        </Label>
                        <input
                          type="checkbox"
                          id="breakfast"
                          checked={mealData.breakfast}
                          onChange={(e) =>
                            setMealData({ ...mealData, breakfast: e.target.checked })
                          }
                          className="w-5 h-5 rounded border-gray-300"
                        />
                      </div>
                      <div className="flex items-center justify-between border border-gray-200 rounded-lg p-3">
                        <Label htmlFor="lunch" className="cursor-pointer">
                          점심
                        </Label>
                        <input
                          type="checkbox"
                          id="lunch"
                          checked={mealData.lunch}
                          onChange={(e) =>
                            setMealData({ ...mealData, lunch: e.target.checked })
                          }
                          className="w-5 h-5 rounded border-gray-300"
                        />
                      </div>
                      <div className="flex items-center justify-between border border-gray-200 rounded-lg p-3">
                        <Label htmlFor="dinner" className="cursor-pointer">
                          저녁
                        </Label>
                        <input
                          type="checkbox"
                          id="dinner"
                          checked={mealData.dinner}
                          onChange={(e) =>
                            setMealData({ ...mealData, dinner: e.target.checked })
                          }
                          className="w-5 h-5 rounded border-gray-300"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 rounded-lg">
                    <p className="text-sm text-orange-900 mb-1">오늘의 식사</p>
                    <p className="text-2xl font-bold text-orange-700">
                      {[mealData.breakfast, mealData.lunch, mealData.dinner].filter(
                        Boolean
                      ).length}
                      /3 회
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Label>식욕 상태</Label>
                    <RadioGroup
                      value={mealData.appetite}
                      onValueChange={(value) =>
                        setMealData({ ...mealData, appetite: value })
                      }
                    >
                      <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3">
                        <RadioGroupItem value="1" id="appetite-low" />
                        <Label htmlFor="appetite-low" className="flex-1 cursor-pointer">
                          식욕 없음
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3">
                        <RadioGroupItem value="2" id="appetite-normal" />
                        <Label
                          htmlFor="appetite-normal"
                          className="flex-1 cursor-pointer"
                        >
                          보통
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3">
                        <RadioGroupItem value="3" id="appetite-good" />
                        <Label htmlFor="appetite-good" className="flex-1 cursor-pointer">
                          식욕 좋음
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Button onClick={handleSaveMeals} className="w-full gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    식사 기록 저장
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Activity Tab */}
            <TabsContent value="activity">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-600" />
                    활동 기록
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <Activity className="w-5 h-5 text-green-600" />
                      <div>
                        <Label className="cursor-pointer">운동 여부</Label>
                        <p className="text-sm text-gray-500">
                          산책, 운동, 스트레칭 등
                        </p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={activityData.exercise}
                      onChange={(e) =>
                        setActivityData({ ...activityData, exercise: e.target.checked })
                      }
                      className="w-5 h-5 rounded border-gray-300"
                    />
                  </div>

                  {activityData.exercise && (
                    <div className="space-y-2">
                      <Label htmlFor="exercise-minutes">운동 시간 (분)</Label>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <Input
                          id="exercise-minutes"
                          type="number"
                          value={activityData.exerciseMinutes}
                          onChange={(e) =>
                            setActivityData({
                              ...activityData,
                              exerciseMinutes: e.target.value,
                            })
                          }
                          placeholder="30"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="steps">걸음 수 (선택)</Label>
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-gray-400" />
                      <Input
                        id="steps"
                        type="number"
                        value={activityData.steps}
                        onChange={(e) =>
                          setActivityData({ ...activityData, steps: e.target.value })
                        }
                        placeholder="5000"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <Sun className="w-5 h-5 text-yellow-600" />
                      <div>
                        <Label className="cursor-pointer">외출 여부</Label>
                        <p className="text-sm text-gray-500">집 밖으로 나갔나요?</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={activityData.outdoors}
                      onChange={(e) =>
                        setActivityData({ ...activityData, outdoors: e.target.checked })
                      }
                      className="w-5 h-5 rounded border-gray-300"
                    />
                  </div>

                  <Button onClick={handleSaveActivity} className="w-full gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    활동 기록 저장
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Mood Tab */}
            <TabsContent value="mood">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-pink-600" />
                    기분 기록
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <Label>오늘의 전반적인 기분</Label>
                    <RadioGroup
                      value={moodData.mood}
                      onValueChange={(value) =>
                        setMoodData({ ...moodData, mood: value })
                      }
                    >
                      <div className="flex items-center space-x-2 border border-green-200 bg-green-50 rounded-lg p-3">
                        <RadioGroupItem value="good" id="mood-good" />
                        <Label htmlFor="mood-good" className="flex-1 cursor-pointer">
                          <div className="flex items-center gap-2">
                            <Smile className="w-5 h-5 text-green-600" />
                            <span>좋음</span>
                          </div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 border border-yellow-200 bg-yellow-50 rounded-lg p-3">
                        <RadioGroupItem value="neutral" id="mood-neutral" />
                        <Label
                          htmlFor="mood-neutral"
                          className="flex-1 cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <Meh className="w-5 h-5 text-yellow-600" />
                            <span>보통</span>
                          </div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 border border-red-200 bg-red-50 rounded-lg p-3">
                        <RadioGroupItem value="bad" id="mood-bad" />
                        <Label htmlFor="mood-bad" className="flex-1 cursor-pointer">
                          <div className="flex items-center gap-2">
                            <Frown className="w-5 h-5 text-red-600" />
                            <span>나쁨</span>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-3">
                    <Label>감정 강도</Label>
                    <div className="px-2">
                      <Slider
                        value={moodData.intensity}
                        onValueChange={(value) =>
                          setMoodData({ ...moodData, intensity: value })
                        }
                        max={10}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-gray-500 mt-2">
                        <span>약함</span>
                        <span className="font-medium text-gray-900">
                          {moodData.intensity[0]}/10
                        </span>
                        <span>강함</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>불안/걱정 수준</Label>
                    <div className="px-2">
                      <Slider
                        value={moodData.anxiety}
                        onValueChange={(value) =>
                          setMoodData({ ...moodData, anxiety: value })
                        }
                        max={10}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-gray-500 mt-2">
                        <span>낮음</span>
                        <span className="font-medium text-gray-900">
                          {moodData.anxiety[0]}/10
                        </span>
                        <span>높음</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>사회적 상호작용</Label>
                    <RadioGroup
                      value={moodData.social}
                      onValueChange={(value) =>
                        setMoodData({ ...moodData, social: value })
                      }
                    >
                      <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3">
                        <RadioGroupItem value="0" id="social-none" />
                        <Label htmlFor="social-none" className="flex-1 cursor-pointer">
                          없음
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3">
                        <RadioGroupItem value="1" id="social-minimal" />
                        <Label htmlFor="social-minimal" className="flex-1 cursor-pointer">
                          최소 (1-2회 대화)
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3">
                        <RadioGroupItem value="2" id="social-moderate" />
                        <Label
                          htmlFor="social-moderate"
                          className="flex-1 cursor-pointer"
                        >
                          보통 (여러 번 대화)
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3">
                        <RadioGroupItem value="3" id="social-active" />
                        <Label htmlFor="social-active" className="flex-1 cursor-pointer">
                          활발 (모임, 외출 등)
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Button onClick={handleSaveMood} className="w-full gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    기분 기록 저장
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

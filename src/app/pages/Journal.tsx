import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Calendar } from "../components/ui/calendar";
import { PenLine, Heart, Sparkles, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface JournalEntry {
  id: string;
  date: Date;
  content: string;
  prompts: {
    difficult?: string;
    grateful?: string;
    anxious?: string;
  };
}

export function Journal() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentEntry, setCurrentEntry] = useState({
    difficult: "",
    grateful: "",
    anxious: "",
    freeform: "",
  });

  // Mock existing entries
  const [entries] = useState<JournalEntry[]>([
    {
      id: "1",
      date: new Date(2026, 3, 5),
      content: "오늘은 친구들과 만나서 기분이 좋았다.",
      prompts: {
        grateful: "친구들과의 시간",
      },
    },
    {
      id: "2",
      date: new Date(2026, 3, 4),
      content: "피곤했지만 운동을 해서 뿌듯했다.",
      prompts: {
        difficult: "업무 스트레스",
        grateful: "운동할 수 있는 건강",
      },
    },
  ]);

  const hasEntryForDate = (date: Date) => {
    return entries.some(
      (entry) =>
        entry.date.toDateString() === date.toDateString()
    );
  };

  const getEntryForDate = (date: Date) => {
    return entries.find(
      (entry) => entry.date.toDateString() === date.toDateString()
    );
  };

  const handleSave = () => {
    if (
      !currentEntry.difficult &&
      !currentEntry.grateful &&
      !currentEntry.anxious &&
      !currentEntry.freeform
    ) {
      toast.error("최소 하나 이상의 항목을 작성해주세요");
      return;
    }
    toast.success("감정 일기가 저장되었습니다");
    // Reset form
    setCurrentEntry({
      difficult: "",
      grateful: "",
      anxious: "",
      freeform: "",
    });
  };

  const selectedEntry = getEntryForDate(selectedDate);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          <Heart className="w-8 h-8 text-pink-600" />
          감정 일기
        </h1>
        <p className="text-gray-600">
          오늘 하루의 감정과 생각을 기록하며 자기 성찰의 시간을 가져보세요
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>날짜 선택</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                className="rounded-md border"
                modifiers={{
                  hasEntry: (date) => hasEntryForDate(date),
                }}
                modifiersStyles={{
                  hasEntry: {
                    fontWeight: "bold",
                    textDecoration: "underline",
                    color: "#4f46e5",
                  },
                }}
              />
              <div className="mt-4 p-3 bg-pink-50 rounded-lg">
                <p className="text-sm text-pink-900 font-medium">선택한 날짜</p>
                <p className="text-lg font-semibold text-pink-700">
                  {selectedDate.toLocaleDateString("ko-KR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                {hasEntryForDate(selectedDate) && (
                  <Badge className="mt-2 bg-pink-600">기록 있음</Badge>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-purple-900 mb-1">작성 팁</p>
                  <p className="text-sm text-purple-700">
                    완벽한 문장이 아니어도 괜찮아요. 떠오르는 생각과 감정을 솔직하게
                    적어보세요.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Journal Entry Form */}
        <div className="lg:col-span-2 space-y-6">
          {selectedEntry ? (
            // View existing entry
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>저장된 일기</span>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Trash2 className="w-4 h-4" />
                    삭제
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedEntry.prompts.difficult && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm font-medium text-blue-900 mb-2">
                      가장 힘들었던 순간
                    </p>
                    <p className="text-blue-800">{selectedEntry.prompts.difficult}</p>
                  </div>
                )}
                {selectedEntry.prompts.grateful && (
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm font-medium text-green-900 mb-2">
                      감사했던 일
                    </p>
                    <p className="text-green-800">{selectedEntry.prompts.grateful}</p>
                  </div>
                )}
                {selectedEntry.prompts.anxious && (
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <p className="text-sm font-medium text-yellow-900 mb-2">
                      불안했던 생각
                    </p>
                    <p className="text-yellow-800">{selectedEntry.prompts.anxious}</p>
                  </div>
                )}
                {selectedEntry.content && (
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <p className="text-sm font-medium text-purple-900 mb-2">
                      자유 기록
                    </p>
                    <p className="text-purple-800 whitespace-pre-wrap">
                      {selectedEntry.content}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            // Create new entry
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PenLine className="w-5 h-5" />
                    가이드 질문
                  </CardTitle>
                  <p className="text-sm text-gray-600">
                    아래 질문들에 답하며 오늘을 되돌아보세요
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      오늘 가장 힘들었던 순간은?
                    </label>
                    <Textarea
                      value={currentEntry.difficult}
                      onChange={(e) =>
                        setCurrentEntry({ ...currentEntry, difficult: e.target.value })
                      }
                      placeholder="힘들었던 일, 스트레스를 받은 상황 등을 자유롭게 적어보세요..."
                      className="min-h-24 resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      감사했던 일은 무엇인가요?
                    </label>
                    <Textarea
                      value={currentEntry.grateful}
                      onChange={(e) =>
                        setCurrentEntry({ ...currentEntry, grateful: e.target.value })
                      }
                      placeholder="작은 것이라도 괜찮아요. 고마웠던 일, 좋았던 순간을 떠올려보세요..."
                      className="min-h-24 resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      불안하거나 걱정되는 생각이 있나요?
                    </label>
                    <Textarea
                      value={currentEntry.anxious}
                      onChange={(e) =>
                        setCurrentEntry({ ...currentEntry, anxious: e.target.value })
                      }
                      placeholder="머릿속을 맴도는 걱정, 불안한 생각을 글로 표현해보세요..."
                      className="min-h-24 resize-none"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="w-5 h-5" />
                    자유 기록
                  </CardTitle>
                  <p className="text-sm text-gray-600">
                    오늘 하루를 자유롭게 기록해보세요
                  </p>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={currentEntry.freeform}
                    onChange={(e) =>
                      setCurrentEntry({ ...currentEntry, freeform: e.target.value })
                    }
                    placeholder="오늘의 감정, 생각, 경험, 깨달음 등 무엇이든 자유롭게 적어보세요..."
                    className="min-h-40 resize-none"
                  />

                  <div className="flex gap-3 mt-6">
                    <Button onClick={handleSave} className="flex-1 gap-2">
                      <Save className="w-4 h-4" />
                      저장하기
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() =>
                        setCurrentEntry({
                          difficult: "",
                          grateful: "",
                          anxious: "",
                          freeform: "",
                        })
                      }
                    >
                      초기화
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {/* Writing Benefits */}
          <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
            <CardHeader>
              <CardTitle className="text-lg">💭 감정 일기의 효과</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">•</span>
                  <span>자신의 감정을 객관적으로 바라볼 수 있습니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">•</span>
                  <span>스트레스와 불안을 완화하는 데 도움이 됩니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">•</span>
                  <span>감정 패턴을 발견하고 자기 이해를 높입니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">•</span>
                  <span>긍정적인 경험에 집중하는 습관을 기릅니다</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

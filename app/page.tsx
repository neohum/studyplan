"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
// import html2pdf from 'html2pdf.js'; // Moved to dynamic import

// Suggestions for teaching methods (based on real-time internet search for elementary education, translated to Korean)
const teachingMethodSuggestions = {
  "탐구 기반 학습": "학생들이 질문을 하고 손으로 직접 탐구하며 호기심과 비판적 사고를 키우는 학습으로, 초등학교 환경에 적합합니다. 예를 들어, 과학 실험을 통해 학생들이 가설을 세우고 테스트하며 학습합니다. 이 방법은 학생들의 참여도를 높이고, 문제 해결 능력을 기릅니다.",
  "프로젝트 기반 학습": "학생들이 실제 세계 프로젝트에 참여하여 여러 기술을 통합하고 협력과 문제 해결 능력을 증진시킵니다. 예를 들어, 그룹 프로젝트로 환경 보호 캠페인을 기획하고 실행합니다. 이 방법은 실무 경험을 제공하고, 팀워크를 강화합니다.",
  "협력 학습": "학생들이 공통 목표를 위해 함께 작업하며 사회적 기술과 동료 지원을 구축하는 그룹 활동입니다. 예를 들어, 짝 활동으로 서로의 아이디어를 공유하고 토론합니다. 이 방법은 사회성을 기르고, 학습 동기를 높입니다.",
  "직접 교수": "교사가 명확한 설명과 시연을 통해 새로운 개념을 소개하고 기초 지식을 확보하는 수업입니다. 예를 들어, 수학 개념을 단계적으로 설명하고 예제를 풀어봅니다. 이 방법은 체계적인 학습을 제공하고, 기초를 탄탄히 합니다.",
  "차별화 교수": "학생 개개인의 요구에 맞춰 다양한 활동을 제공하여 서로 다른 학습 스타일과 속도를 수용합니다. 예를 들어, 고난도 학생에게 추가 과제를 주고, 저난도 학생에게 기본 활동을 제공합니다. 이 방법은 포용적 교육을 실현합니다.",
  "체험 학습": "현장 학습이나 실험을 통해 추상적 개념을 구체화하는 직접적인 경험을 통한 학습입니다. 예를 들어, 박물관 견학이나 야외 실험을 통해 역사를 배우거나 과학을 탐구합니다. 이 방법은 기억력을 강화하고, 흥미를 유발합니다.",
  "스토리텔링": "이야기나 역할扮演을 통해 학생들의 감정을 자극하고 관련 맥락에서 정보를 기억하도록 돕습니다. 예를 들어, 역사 이야기를 들려주며 인물 역할을 맡깁니다. 이 방법은 창의성을 기르고, 감정적 연결을 만듭니다.",
  "시각 자료 및 멀티미디어": "그림, 비디오, 차트, 대화형 도구를 포함하여 시각적 학습자를 지원하고 복잡한 주제의 이해를 향상시킵니다. 예를 들어, 비디오로 지구과학을 설명합니다. 이 방법은 다양한 학습 스타일을 지원합니다.",
  "게임 및 시뮬레이션": "교육 게임과 시뮬레이션 시나리오를 통해 학습을 재미있고 상호작용적으로 만들어 개념을 강화합니다. 예를 들어, 수학 게임으로 계산을 연습합니다. 이 방법은 동기를 높이고, 반복 학습을 돕습니다.",
  "동료 교수": "학생들이 짝이나 소그룹에서 서로 가르치며 자신의 이해를 강화하고 의사소통 기술을 개발합니다. 예를 들어, 짝 활동으로 개념을 설명합니다. 이 방법은 이해도를 깊이고, 리더십을 기릅니다."
};

// Suggestions for expected outcomes (based on real-time internet search for elementary education outcomes, translated to Korean)
const expectedOutcomesSuggestions = {
  "읽기 이해": "학생들이 적절한 연령대의 텍스트(픽션 및 논픽션)를 읽고 이해하며, 주요 아이디어를 요약하고 추론을 할 수 있습니다. 예를 들어, 책을 읽고 내용을 요약하거나, 질문에 답합니다. 이 능력은 언어 발달과 사고력을 기릅니다.",
  "수학적 문제 해결": "학생들이 기본 산술 연산을 적용하여 실제 문제를 해결합니다 (예: 거스름돈 계산이나 거리 측정). 예를 들어, 일상 문제를 수학으로 해결합니다. 이 능력은 논리적 사고와 실용성을 키웁니다.",
  "과학적 탐구": "학생들이 자연 현상을 관찰하고 가설을 세우며, 간단한 실험을 수행하고 증거에 기반한 결론을 도출합니다. 예를 들어, 식물 성장 실험을 합니다. 이 능력은 호기심과 과학적 방법을 기릅니다.",
  "역사적 인식": "학생들이 주요 역사적 사건, 인물, 연표를 습득하고 과거가 현재에 미치는 영향을 이해합니다. 예를 들어, 역사 이야기를 듣고 토론합니다. 이 능력은 시간 개념과 문화 이해를 돕습니다.",
  "지리적 지식": "학생들이 지도에서 대륙, 국가, 기본 지형을 식별하고 기후와 문화 개념을 이해합니다. 예를 들어, 세계 지도를 보고 나라를 찾습니다. 이 능력은 공간 인식과 글로벌 시각을 기릅니다.",
  "시민적 책임": "학생들이 지역사회 역할, 규칙, 민주적 과정을 배우고 교실 의사결정에 참여합니다. 예를 들어, 교실 규칙을 만들고 따릅니다. 이 능력은 사회성과 윤리의식을 기릅니다.",
  "예술적 표현": "학생들이 시각 예술, 음악, 드라마를 창작하고 감정과 아이디어를 다양한 매체로 표현합니다. 예를 들어, 그림을 그리거나 노래를 부릅니다. 이 능력은 창의성과 감정 표현을 기릅니다.",
  "신체 건강": "학생들이 운동 기술, 조정력, 팀워크를 통해 체력을 개발하고 신체 활동과 스포츠에 참여합니다. 예를 들어, 체육 수업에서 게임을 합니다. 이 능력은 건강과 협력을 기릅니다.",
  "디지털 리터러시": "학생들이 연구, 의사소통, 기본 코딩을 위해 기술 도구를 사용하고 온라인 안전을 이해합니다. 예를 들어, 컴퓨터로 검색하고 프레젠테이션을 만듭니다. 이 능력은 미래 기술 사회에 적응합니다.",
  "정서적 지능": "학생들이 자신의 감정을 인식하고 관리하며, 타인을 공감하고 긍정적인 관계를 구축합니다. 예를 들어, 감정 일기를 쓰고 친구를 도와줍니다. 이 능력은 정신 건강과 사회성을 기릅니다."
};

export default function Home() {
  // State variables
  const [author, setAuthor] = useState("");
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");
  const [period, setPeriod] = useState("");
  const [topic, setTopic] = useState("");
  const [lessonPlan, setLessonPlan] = useState("1) \n2) \n3) \n추가 사항 입력");
  const [teachingMethod, setTeachingMethod] = useState("1) \n2) \n3) \n추가 사항 입력");
  const [expectedOutcomes, setExpectedOutcomes] = useState("1) \n2) \n3) \n추가 사항 입력");
  const [date, setDate] = useState(new Date().toLocaleString());

  // Load author and grade from localStorage on mount
  useEffect(() => {
    const savedAuthor = localStorage.getItem("author");
    if (savedAuthor) {
      setAuthor(savedAuthor);
    }
    const savedGrade = localStorage.getItem("grade");
    if (savedGrade) {
      setGrade(savedGrade);
    }
  }, []);

  // Handle author input change and save to localStorage
  const handleAuthorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAuthor(value);
    localStorage.setItem("author", value);
  };

  // Generate PDF from form data using html2pdf for better Korean support
  const generatePDF = async (data: any) => {
    const html2pdf = (await import('html2pdf.js')).default;
    const element = document.createElement('div');
    element.innerHTML = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h1 style="text-align: center;">학습 주제 분석</h1>
        <table border="1" style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <td style="padding: 8px; font-weight: bold; background-color: #f0f0f0; border: 1px solid black;">작성자</td>
            <td style="padding: 8px; border: 1px solid black;">${data.author}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold; background-color: #f0f0f0; border: 1px solid black;">과목</td>
            <td style="padding: 8px; border: 1px solid black;">${data.subject}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold; background-color: #f0f0f0; border: 1px solid black;">학년</td>
            <td style="padding: 8px; border: 1px solid black;">${data.grade}학년</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold; background-color: #f0f0f0; border: 1px solid black;">교시</td>
            <td style="padding: 8px; border: 1px solid black;">${data.period}교시</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold; background-color: #f0f0f0; border: 1px solid black;">학습주제</td>
            <td style="padding: 8px; border: 1px solid black;">${data.topic}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold; background-color: #f0f0f0; border: 1px solid black;">날짜</td>
            <td style="padding: 8px; border: 1px solid black;">${data.date}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold; background-color: #f0f0f0; border: 1px solid black;">학습주제 분석 및 수업 계획</td>
            <td style="padding: 8px; white-space: pre-wrap; border: 1px solid black;">${data.lessonPlan}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold; background-color: #f0f0f0; border: 1px solid black;">수업 실행 방법</td>
            <td style="padding: 8px; white-space: pre-wrap; border: 1px solid black;">${data.teachingMethod}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold; background-color: #f0f0f0; border: 1px solid black;">수업 결과물 예측</td>
            <td style="padding: 8px; white-space: pre-wrap; border: 1px solid black;">${data.expectedOutcomes}</td>
          </tr>
        </table>
      </div>
    `;
    const dateStr = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const fileName = `${data.author}_${dateStr}_${data.period}교시_${data.subject}.pdf`;
    html2pdf().from(element).save(fileName);
  };

  // Handle form submission with validation
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation checks
    if (!author.trim()) {
      Swal.fire("오류", "작성자를 입력해주세요.", "error");
      return;
    }
    if (!subject) {
      Swal.fire("오류", "과목을 선택해주세요.", "error");
      return;
    }
    if (!grade) {
      Swal.fire("오류", "학년을 선택해주세요.", "error");
      return;
    }
    if (!period) {
      Swal.fire("오류", "교시를 선택해주세요.", "error");
      return;
    }
    if (!topic.trim()) {
      Swal.fire("오류", "학습주제를 입력해주세요.", "error");
      return;
    }
    if (!lessonPlan.trim() || lessonPlan.trim().length < 100) {
      Swal.fire("오류", "학습주제 분석 및 수업 계획은 최소 100자 이상 입력해주세요.", "error");
      return;
    }
    if (!teachingMethod.trim() || teachingMethod.trim().length < 100) {
      Swal.fire("오류", "수업 실행 방법은 최소 100자 이상 입력해주세요.", "error");
      return;
    }
    if (!expectedOutcomes.trim() || expectedOutcomes.trim().length < 100) {
      Swal.fire("오류", "수업 결과물 예측은 최소 100자 이상 입력해주세요.", "error");
      return;
    }
    if (teachingMethod.includes("[제안 받은 내용입니다. 학생이 직접 수정해주세요.]")) {
      Swal.fire("오류", "제안 받은 수업 실행 방법을 바탕으로 내용을 수정해주세요.", "error");
      return;
    }
    if (expectedOutcomes.includes("[제안 받은 내용입니다. 학생이 직접 수정해주세요.]")) {
      Swal.fire("오류", "제안 받은 수업 결과물 예측을 바탕으로 내용을 수정해주세요.", "error");
      return;
    }

    // Confirmation dialog
    const result = await Swal.fire({
      title: "제출 확인",
      text: "수업 계획을 제출하시겠습니까?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "제출",
      cancelButtonText: "취소",
    });

    if (result.isConfirmed) {
      const data = {
        author,
        subject,
        grade,
        period: parseInt(period),
        topic,
        date,
        lessonPlan,
        teachingMethod,
        expectedOutcomes,
      };
      console.log("Study Plan Submitted:", data);
      // Here you can save to a database or file
      await generatePDF(data);
      Swal.fire("제출 완료!", "수업 계획이 성공적으로 제출되었고 PDF가 다운로드됩니다.", "success");

      // Reset form
      setSubject("");
      setPeriod("");
      setTopic("");
      setLessonPlan("1) \n2) \n3) \n추가 사항 입력");
      setTeachingMethod("1) \n2) \n3) \n추가 사항 입력");
      setExpectedOutcomes("1) \n2) \n3) \n추가 사항 입력");
    }
  };

  // Handle suggestion for teaching method
  const handleTeachingMethodSuggestion = async () => {
    const { value: selectedIndex } = await Swal.fire({
      title: "수업 실행 방법 제안",
      input: "select",
      inputOptions: Object.keys(teachingMethodSuggestions),
      inputPlaceholder: "제안을 선택하세요",
      showCancelButton: true,
      width: '600px',
    });
    if (selectedIndex !== undefined) {
      const keys = Object.keys(teachingMethodSuggestions);
      const selectedKey = keys[parseInt(selectedIndex)];
      setTeachingMethod(teachingMethodSuggestions[selectedKey as keyof typeof teachingMethodSuggestions] + "\n\n[제안 받은 내용입니다. 학생이 직접 수정해주세요.]");
    }
  };

  // Handle suggestion for expected outcomes
  const handleExpectedOutcomesSuggestion = async () => {
    const keys = Object.keys(expectedOutcomesSuggestions);
    const html = keys.map(key => `<label style="display: block; padding: 5px; border: 1px solid #ccc; border-radius: 4px;"><input type="checkbox" value="${key}"> ${key}</label>`).join('');
    const { value: selectedKeys } = await Swal.fire({
      title: "수업 결과물 예측 제안 (여러 개 선택 가능)",
      html: `<div id="checkboxes" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; max-height: 400px; overflow-y: auto;">${html}</div>`,
      showCancelButton: true,
      confirmButtonText: "선택",
      cancelButtonText: "취소",
      width: '700px',
      preConfirm: () => {
        const checked = Array.from(document.querySelectorAll('#checkboxes input:checked')).map(el => (el as HTMLInputElement).value);
        return checked;
      }
    });
    if (selectedKeys && selectedKeys.length > 0) {
      const selectedSuggestions = selectedKeys.map((key: string) => expectedOutcomesSuggestions[key as keyof typeof expectedOutcomesSuggestions]);
      setExpectedOutcomes(selectedSuggestions.join('\n\n') + "\n\n[제안 받은 내용입니다. 학생이 직접 수정해주세요.]");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl">
        <h1 className="text-2xl font-bold mb-6 text-center">학습 주제 분석</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Author Field */}
          <div>
            <label className="block text-sm font-medium mb-1">작성자 <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={author}
              onChange={handleAuthorChange}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>

          {/* Subject Field */}
          <div>
            <label className="block text-sm font-medium mb-1">과목 <span className="text-red-500">*</span></label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            >
              <option value="">과목 선택</option>
              <option value="국어">국어</option>
              <option value="수학">수학</option>
              <option value="사회">사회</option>
              <option value="과학">과학</option>
              <option value="영어">영어</option>
              <option value="미술">미술</option>
              <option value="음악">음악</option>
              <option value="체육">체육</option>
              <option value="실과">실과</option>
              <option value="도덕">도덕</option>
            </select>
          </div>

          {/* Grade Field */}
          <div>
            <label className="block text-sm font-medium mb-1">학년 <span className="text-red-500">*</span></label>
            <select
              value={grade}
              onChange={(e) => {
                const value = e.target.value;
                setGrade(value);
                localStorage.setItem("grade", value);
              }}
              className="w-full p-2 border border-gray-300 rounded"
              required
            >
              <option value="">학년 선택</option>
              <option value="1">1학년</option>
              <option value="2">2학년</option>
              <option value="3">3학년</option>
              <option value="4">4학년</option>
              <option value="5">5학년</option>
              <option value="6">6학년</option>
            </select>
          </div>

          {/* Period Field */}
          <div>
            <label className="block text-sm font-medium mb-1">교시 <span className="text-red-500">*</span></label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            >
              <option value="">교시 선택</option>
              <option value="1">1교시</option>
              <option value="2">2교시</option>
              <option value="3">3교시</option>
              <option value="4">4교시</option>
              <option value="5">5교시</option>
              <option value="6">6교시</option>
            </select>
          </div>

          {/* Topic Field */}
          <div>
            <label className="block text-sm font-medium mb-1">학습주제 <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>

          {/* Date Field */}
          <div>
            <label className="block text-sm font-medium mb-1">날짜</label>
            <input
              type="text"
              value={date}
              readOnly
              className="w-full p-2 border border-gray-300 rounded bg-gray-100"
            />
          </div>

          {/* Lesson Plan Field */}
          <div>
            <label className="block text-sm font-medium mb-1">학습주제 분석 및 수업 계획 (최소 100자) <span className="text-red-500">*</span></label>
            <textarea
              value={lessonPlan}
              onChange={(e) => setLessonPlan(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              rows={4}
              required
            />
            <button
              type="button"
              onClick={() => Swal.fire("학습주제 분석 및 수업 계획", "학습 주제를 분석하고 이에 기반한 수업 계획을 작성하세요. 목표, 내용, 방법 등을 포함합니다. (최소 100자)")}
              className="mt-1 text-sm text-blue-500 hover:underline"
            >
              도움말
            </button>
          </div>

          {/* Teaching Method Field */}
          <div>
            <label className="block text-sm font-medium mb-1">수업 실행 방법 (최소 100자) <span className="text-red-500">*</span></label>
            <textarea
              value={teachingMethod}
              onChange={(e) => setTeachingMethod(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              rows={4}
              required
            />
            <div className="flex gap-2 mt-1">
              <button
                type="button"
                onClick={() => Swal.fire("수업 실행 방법", "수업을 진행하는 구체적인 방법과 절차를 설명하세요. 활동, 도구, 시간 배분 등을 포함합니다. (최소 100자)")}
                className="text-sm text-blue-500 hover:underline"
              >
                도움말
              </button>
              <button
                type="button"
                onClick={handleTeachingMethodSuggestion}
                className="text-sm text-green-500 hover:underline"
              >
                제안 받기
              </button>
            </div>
          </div>

          {/* Expected Outcomes Field */}
          <div>
            <label className="block text-sm font-medium mb-1">수업 결과물 예측 (최소 100자) <span className="text-red-500">*</span></label>
            <textarea
              value={expectedOutcomes}
              onChange={(e) => setExpectedOutcomes(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              rows={4}
              required
            />
            <div className="flex gap-2 mt-1">
              <button
                type="button"
                onClick={() => Swal.fire("수업 결과물 예측", "수업 후 학생들이 얻을 수 있는 결과물이나 성취도를 예측하세요. 평가 기준, 기대 효과 등을 포함합니다. (최소 100자)")}
                className="text-sm text-blue-500 hover:underline"
              >
                도움말
              </button>
              <button
                type="button"
                onClick={handleExpectedOutcomesSuggestion}
                className="text-sm text-green-500 hover:underline"
              >
                제안 받기
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            제출
          </button>
        </form>
      </div>
    </div>
  );
}

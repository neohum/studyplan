"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import jsPDF from "jspdf";

export default function Home() {
  const [author, setAuthor] = useState("");
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");
  const [period, setPeriod] = useState("");
  const [topic, setTopic] = useState("");
  const [lessonPlan, setLessonPlan] = useState("1) \n2) \n3) \n추가 사항 입력");
  const [teachingMethod, setTeachingMethod] = useState("1) \n2) \n3) \n추가 사항 입력");
  const [expectedOutcomes, setExpectedOutcomes] = useState("1) \n2) \n3) \n추가 사항 입력");
  const [date] = useState(new Date().toLocaleString());

  useEffect(() => {
    const savedAuthor = localStorage.getItem("author");
    if (savedAuthor) {
      setAuthor(savedAuthor);
    }
  }, []);

  const handleAuthorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAuthor(value);
    localStorage.setItem("author", value);
  };

  const generatePDF = (data: any) => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("학습 주제 분석", 20, 20);
    doc.setFontSize(12);
    doc.text(`작성자: ${data.author}`, 20, 40);
    doc.text(`과목: ${data.subject}`, 20, 50);
    doc.text(`학년: ${data.grade}학년`, 20, 60);
    doc.text(`교시: ${data.period}교시`, 20, 70);
    doc.text(`학습주제: ${data.topic}`, 20, 70);
    doc.text(`날짜: ${data.date}`, 20, 80);
    doc.text("학습주제 분석 및 수업 계획:", 20, 100);
    const lessonLines = doc.splitTextToSize(data.lessonPlan, 170);
    doc.text(lessonLines, 20, 110);
    let yPos = 110 + lessonLines.length * 5;
    doc.text("수업 실행 방법:", 20, yPos + 10);
    const methodLines = doc.splitTextToSize(data.teachingMethod, 170);
    doc.text(methodLines, 20, yPos + 20);
    yPos += 20 + methodLines.length * 5;
    doc.text("수업 결과물 예측:", 20, yPos + 10);
    const outcomeLines = doc.splitTextToSize(data.expectedOutcomes, 170);
    doc.text(outcomeLines, 20, yPos + 20);
    const dateStr = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const fileName = `${data.author}_${dateStr}_${data.period}교시_${data.subject}.pdf`;
    doc.save(fileName);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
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
    if (!lessonPlan.trim() || lessonPlan.trim().length < 200) {
      Swal.fire("오류", "학습주제 분석 및 수업 계획은 최소 200자 이상 입력해주세요.", "error");
      return;
    }
    if (!teachingMethod.trim() || teachingMethod.trim().length < 200) {
      Swal.fire("오류", "수업 실행 방법은 최소 200자 이상 입력해주세요.", "error");
      return;
    }
    if (!expectedOutcomes.trim() || expectedOutcomes.trim().length < 200) {
      Swal.fire("오류", "수업 결과물 예측은 최소 200자 이상 입력해주세요.", "error");
      return;
    }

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
      generatePDF(data);
      Swal.fire("제출 완료!", "수업 계획이 성공적으로 제출되었고 PDF가 다운로드됩니다.", "success");

      // Reset form
      setSubject("");
      setGrade("");
      setPeriod("");
      setTopic("");
      setLessonPlan("1) \n2) \n3) \n추가 사항 입력");
      setTeachingMethod("1) \n2) \n3) \n추가 사항 입력");
      setExpectedOutcomes("1) \n2) \n3) \n추가 사항 입력");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl">
        <h1 className="text-2xl font-bold mb-6 text-center">학습 주제 분석</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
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
          <div>
            <label className="block text-sm font-medium mb-1">학년 <span className="text-red-500">*</span></label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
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
          <div>
            <label className="block text-sm font-medium mb-1">날짜</label>
            <input
              type="text"
              value={date}
              readOnly
              className="w-full p-2 border border-gray-300 rounded bg-gray-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">학습주제 분석 및 수업 계획 (최소 200자) <span className="text-red-500">*</span></label>
            <textarea
              value={lessonPlan}
              onChange={(e) => setLessonPlan(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              rows={4}
              required
            />
            <button
              type="button"
              onClick={() => Swal.fire("학습주제 분석 및 수업 계획", "학습 주제를 분석하고 이에 기반한 수업 계획을 작성하세요. 목표, 내용, 방법 등을 포함합니다. (최소 200자)")}
              className="mt-1 text-sm text-blue-500 hover:underline"
            >
              도움말
            </button>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">수업 실행 방법 (최소 200자) <span className="text-red-500">*</span></label>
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
                onClick={() => Swal.fire("수업 실행 방법", "수업을 진행하는 구체적인 방법과 절차를 설명하세요. 활동, 도구, 시간 배분 등을 포함합니다. (최소 200자)")}
                className="text-sm text-blue-500 hover:underline"
              >
                도움말
              </button>
              <button
                type="button"
                onClick={async () => {
                  const suggestions = {
                    "도입-본-마무리": "1) 도입 활동: 학습 주제를 소개하고 학생들의 관심을 유발합니다.\n2) 본 활동: 그룹 토론과 실습을 통해 개념을 탐구합니다.\n3) 마무리 활동: 학습 내용을 정리하고 평가합니다.\n추가 사항 입력",
                    "강의-실습-토론": "1) 강의: 교사가 주요 개념을 설명합니다.\n2) 실습: 학생들이 직접 활동을 수행합니다.\n3) 토론: 그룹별 의견 공유와 토론을 진행합니다.\n추가 사항 입력",
                    "문제해결-협력-발표": "1) 문제 해결: 실제 문제를 제시하고 해결 과정을 안내합니다.\n2) 협력 학습: 팀별로 과제를 수행합니다.\n3) 발표: 결과를 공유하고 피드백을 제공합니다.\n추가 사항 입력",
                    "역사적 맥락 탐구": "1) 역사적 배경 설명: 주제의 역사적 맥락을 소개합니다.\n2) 사례 분석: 실제 사례를 통해 개념을 이해합니다.\n3) 토론 및 반성: 학습 내용을 토론하고 개인적 반성을 유도합니다.\n추가 사항 입력",
                    "과학적 탐구": "1) 가설 설정: 학생들이 가설을 세웁니다.\n2) 실험 설계 및 수행: 실험을 계획하고 실행합니다.\n3) 결과 분석: 데이터를 분석하고 결론을 도출합니다.\n추가 사항 입력",
                    "예술적 표현": "1) 영감 얻기: 예술 작품을 감상하며 영감을 얻습니다.\n2) 창작 활동: 자신의 작품을 만듭니다.\n3) 공유 및 비평: 작품을 공유하고 건설적 비평을 합니다.\n추가 사항 입력",
                    "수학적 문제 해결": "1) 문제 이해: 문제를 정확히 이해합니다.\n2) 전략 개발: 해결 전략을 개발합니다.\n3) 적용 및 검증: 전략을 적용하고 결과를 검증합니다.\n추가 사항 입력",
                    "언어 학습": "1) 어휘 소개: 새로운 단어를 소개합니다.\n2) 문장 구성: 문장을 만들고 연습합니다.\n3) 대화 연습: 실제 대화를 통해 언어를 사용합니다.\n추가 사항 입력",
                    "체육 활동": "1) 워밍업: 준비 운동을 합니다.\n2) 메인 활동: 스포츠나 운동을 수행합니다.\n3) 쿨다운: 마무리 운동과 반성을 합니다.\n추가 사항 입력",
                    "환경 교육": "1) 환경 문제 인식: 현재 환경 문제를 논의합니다.\n2) 조사 및 연구: 환경 데이터를 조사합니다.\n3) 행동 계획: 개선 방안을 제안하고 실행합니다.\n추가 사항 입력",
                    "프로젝트 기반 학습": "1) 프로젝트 기획: 주제를 선택하고 계획합니다.\n2) 연구 및 개발: 자료를 수집하고 프로젝트를 개발합니다.\n3) 발표 및 평가: 결과를 발표하고 평가합니다.\n추가 사항 입력",
                    "역할扮演": "1) 역할 할당: 학생들에게 역할을 부여합니다.\n2) 시나리오 연습: 상황을 연습합니다.\n3) 성찰: 역할 수행 후 경험을 공유합니다.\n추가 사항 입력",
                    "디지털 도구 활용": "1) 도구 소개: 디지털 도구를 소개합니다.\n2) 실습: 도구를 사용하여 작업합니다.\n3) 결과 공유: 디지털 작품을 공유합니다.\n추가 사항 입력",
                    "문화 탐구": "1) 문화 소개: 다른 문화를 소개합니다.\n2) 비교 분석: 자신의 문화와 비교합니다.\n3) 문화 체험: 문화 활동을 경험합니다.\n추가 사항 입력",
                    "윤리적 토론": "1) 사례 제시: 윤리적 딜레마를 제시합니다.\n2) 관점 공유: 다양한 관점을 논의합니다.\n3) 결론 도출: 합의된 결론을 도출합니다.\n추가 사항 입력",
                    "창의적 글쓰기": "1) 영감 찾기: 창의적 아이디어를 모읍니다.\n2) 초안 작성: 글을 작성합니다.\n3) 수정 및 공유: 글을 수정하고 공유합니다.\n추가 사항 입력",
                    "음악 감상 및 분석": "1) 음악 감상: 작품을 듣습니다.\n2) 요소 분석: 음악적 요소를 분석합니다.\n3) 창작 시도: 자신의 음악을 만듭니다.\n추가 사항 입력",
                    "경제 교육": "1) 기본 개념 설명: 경제 용어를 소개합니다.\n2) 사례 연구: 실제 경제 사례를 분석합니다.\n3) 시뮬레이션: 경제 시뮬레이션을 수행합니다.\n추가 사항 입력",
                    "건강 교육": "1) 건강 지식 전달: 건강 정보를 제공합니다.\n2) 실천 활동: 건강 습관을 실천합니다.\n3) 모니터링: 건강 상태를 모니터링합니다.\n추가 사항 입력",
                    "사회적 문제 해결": "1) 문제 식별: 사회적 문제를 파악합니다.\n2) 해결 방안 모색: 해결책을 brainstorm합니다.\n3) 캠페인 실행: 해결 방안을 실행합니다.\n추가 사항 입력",
                    "기술 교육": "1) 기술 소개: 새로운 기술을 소개합니다.\n2) 실습: 기술을 사용하여 프로젝트를 만듭니다.\n3) 혁신 아이디어: 기술을 혁신적으로 사용하는 아이디어를 제안합니다.\n추가 사항 입력",
                  };
                  const { value: selectedIndex } = await Swal.fire({
                    title: "수업 실행 방법 제안",
                    input: "select",
                    inputOptions: Object.keys(suggestions),
                    inputPlaceholder: "제안을 선택하세요",
                    showCancelButton: true,
                    width: '600px',
                  });
                  if (selectedIndex !== undefined) {
                    const keys = Object.keys(suggestions);
                    const selectedKey = keys[parseInt(selectedIndex)];
                    setTeachingMethod(suggestions[selectedKey as keyof typeof suggestions]);
                  }
                }}
                className="text-sm text-green-500 hover:underline"
              >
                제안 받기
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">수업 결과물 예측 (최소 200자) <span className="text-red-500">*</span></label>
            <textarea
              value={expectedOutcomes}
              onChange={(e) => setExpectedOutcomes(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              rows={4}
              required
            />
            <button
              type="button"
              onClick={() => Swal.fire("수업 결과물 예측", "수업 후 학생들이 얻을 수 있는 결과물이나 성취도를 예측하세요. 평가 기준, 기대 효과 등을 포함합니다. (최소 200자)")}
              className="mt-1 text-sm text-blue-500 hover:underline"
            >
              도움말
            </button>
          </div>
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

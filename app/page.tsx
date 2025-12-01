"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import jsPDF from "jspdf";

export default function Home() {
  const [author, setAuthor] = useState("");
  const [subject, setSubject] = useState("");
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
    doc.text(`교시: ${data.period}교시`, 20, 60);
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

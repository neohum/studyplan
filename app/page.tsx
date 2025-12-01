"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import jsPDF from "jspdf";

// Suggestions for teaching methods (based on real-time internet search for elementary education)
const teachingMethodSuggestions = {
  "Inquiry-Based Learning": "Encourage students to ask questions and explore topics through hands-on investigations, fostering curiosity and critical thinking in elementary school settings.",
  "Project-Based Learning": "Students work on real-world projects related to the subject, integrating multiple skills and promoting collaboration and problem-solving.",
  "Cooperative Learning": "Group activities where students work together to achieve common goals, building social skills and peer support in a classroom environment.",
  "Direct Instruction": "Teacher-led lessons with clear explanations and demonstrations, ideal for introducing new concepts and ensuring foundational knowledge.",
  "Differentiated Instruction": "Tailor teaching methods to individual student needs, using varied activities to accommodate different learning styles and paces.",
  "Experiential Learning": "Learning through direct experiences, such as field trips or experiments, making abstract concepts more concrete for young learners.",
  "Storytelling": "Use narratives, stories, or role-playing to engage students emotionally and help them remember information through relatable contexts.",
  "Visual Aids and Multimedia": "Incorporate pictures, videos, charts, and interactive tools to support visual learners and enhance understanding of complex topics.",
  "Games and Simulations": "Educational games and simulated scenarios to make learning fun and interactive, reinforcing concepts through play.",
  "Peer Teaching": "Students teach each other in pairs or small groups, reinforcing their own understanding while developing communication skills."
};

// Suggestions for expected outcomes (based on real-time internet search for elementary education outcomes)
const expectedOutcomesSuggestions = {
  "Reading Comprehension": "Students demonstrate the ability to read and understand age-appropriate texts, including fiction and non-fiction, by summarizing main ideas and making inferences.",
  "Mathematical Problem-Solving": "Students apply basic arithmetic operations to solve real-world problems, such as calculating change or measuring distances.",
  "Scientific Inquiry": "Students observe natural phenomena, form hypotheses, conduct simple experiments, and draw conclusions based on evidence.",
  "Historical Awareness": "Students gain knowledge of key historical events, figures, and timelines, understanding how the past influences the present.",
  "Geographic Knowledge": "Students identify continents, countries, and basic landforms on maps, and understand concepts like climate and culture.",
  "Civic Responsibility": "Students learn about community roles, rules, and democratic processes, participating in classroom decision-making.",
  "Artistic Expression": "Students create and appreciate visual arts, music, or drama, expressing emotions and ideas through various mediums.",
  "Physical Fitness": "Students develop motor skills, coordination, and teamwork through physical activities and sports.",
  "Digital Literacy": "Students use technology tools for research, communication, and basic coding, understanding online safety.",
  "Emotional Intelligence": "Students recognize and manage their emotions, show empathy towards others, and build positive relationships."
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
  const [date] = useState(new Date().toLocaleString());

  // Load author from localStorage on mount
  useEffect(() => {
    const savedAuthor = localStorage.getItem("author");
    if (savedAuthor) {
      setAuthor(savedAuthor);
    }
  }, []);

  // Handle author input change and save to localStorage
  const handleAuthorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAuthor(value);
    localStorage.setItem("author", value);
  };

  // Generate PDF from form data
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
      const selectedSuggestions = selectedKeys.map(key => expectedOutcomesSuggestions[key as keyof typeof expectedOutcomesSuggestions]);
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

          {/* Teaching Method Field */}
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
                onClick={handleTeachingMethodSuggestion}
                className="text-sm text-green-500 hover:underline"
              >
                제안 받기
              </button>
            </div>
          </div>

          {/* Expected Outcomes Field */}
          <div>
            <label className="block text-sm font-medium mb-1">수업 결과물 예측 (최소 200자) <span className="text-red-500">*</span></label>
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
                onClick={() => Swal.fire("수업 결과물 예측", "수업 후 학생들이 얻을 수 있는 결과물이나 성취도를 예측하세요. 평가 기준, 기대 효과 등을 포함합니다. (최소 200자)")}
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

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CCPChecklist, CCPItem } from '../types';
import { ShieldCheck, Printer, AlertTriangle, CheckCircle2, User, Clock, FileText, ChevronRight, PenTool } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface KitchenCCPProps {
  ccpChecklists: CCPChecklist[];
  onUpdateChecklist: (updatedChecklist: CCPChecklist) => void;
  onAddChecklist: (date: string, writer: string, items: CCPItem[]) => void;
}

export default function KitchenCCP({
  ccpChecklists,
  onUpdateChecklist,
  onAddChecklist
}: KitchenCCPProps) {
  const currentChecklist = ccpChecklists[0] || {
    id: 'ccp-today',
    date: '2026-07-14',
    writer: '이영희 영양교사',
    items: [],
    isSubmitted: false
  };

  const [writer, setWriter] = useState(currentChecklist.writer);
  const [items, setItems] = useState<CCPItem[]>(currentChecklist.items);
  const [signature, setSignature] = useState('');
  const [hasSignature, setHasSignature] = useState(false);
  const [showPrintPreview, setShowPrintPreview] = useState(false);

  // Quick form update handler
  const handleValueChange = (itemId: string, value: string) => {
    const updatedItems = items.map(item => {
      if (item.id === itemId) {
        // Automatically check status based on input values!
        let status: '적합' | '부적합' = '적합';
        const numVal = parseFloat(value);

        if (itemId === 'ccp-2') {
          // CCP 2: Refrigeration temperature must be <= 10°C
          if (!isNaN(numVal) && numVal > 10) {
            status = '부적합';
          }
        } else if (itemId === 'ccp-3') {
          // CCP 3: Cooking core temperature must be >= 85°C
          if (!isNaN(numVal) && numVal < 85) {
            status = '부적합';
          }
        } else if (itemId === 'ccp-4') {
          // CCP 4: Warm foods must be >= 57°C
          if (!isNaN(numVal) && numVal < 57) {
            status = '부적합';
          }
        } else if (itemId === 'ccp-1') {
          // CCP 1: Personal Hygiene dropdown
          if (value === '미흡' || value === '부적합') {
            status = '부적합';
          }
        }

        return { ...item, value, status };
      }
      return item;
    });
    setItems(updatedItems);
  };

  const handleRemarkChange = (itemId: string, remark: string) => {
    const updatedItems = items.map(item => {
      if (item.id === itemId) {
        return { ...item, remark };
      }
      return item;
    });
    setItems(updatedItems);
  };

  const handleStatusChange = (itemId: string, status: '적합' | '부적합') => {
    const updatedItems = items.map(item => {
      if (item.id === itemId) {
        return { ...item, status };
      }
      return item;
    });
    setItems(updatedItems);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasSignature) {
      alert('HACCP 일지 신뢰성 보장을 위해 모바일 또는 마우스 서명을 완료해주세요.');
      return;
    }

    const updatedChecklist: CCPChecklist = {
      ...currentChecklist,
      writer,
      items,
      isSubmitted: true,
      submittedAt: new Date().toISOString()
    };
    onUpdateChecklist(updatedChecklist);
  };

  // Generate simulated electronic signature
  const generateSignature = () => {
    if (!writer) return;
    setSignature(`디지털서명: [${writer}] 🔒 HACCP-VERIFIED-2026`);
    setHasSignature(true);
  };

  // Helper warning checker
  const ccp2Temp = parseFloat(items.find(i => i.id === 'ccp-2')?.value || '');
  const ccp3Temp = parseFloat(items.find(i => i.id === 'ccp-3')?.value || '');
  const ccp4Temp = parseFloat(items.find(i => i.id === 'ccp-4')?.value || '');

  const hasTempWarnings = (ccp2Temp > 10) || (ccp3Temp < 85) || (ccp4Temp < 57);

  return (
    <div className="space-y-6" id="kitchen-ccp-module">
      {/* Top Controls Action Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-5 rounded-2xl border-2.5 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] gap-4">
        <div>
          <span className="text-xs font-black text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full flex items-center gap-1.5 w-fit uppercase font-mono">
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-600" /> 식중독 원천차단 시스템
          </span>
          <h2 className="text-xl font-black text-slate-900 mt-2 font-display">HACCP 스마트 위생관리 대장</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPrintPreview(!showPrintPreview)}
            className="flex items-center gap-1.5 text-xs font-black text-slate-800 bg-white border-2 border-slate-900 px-4 py-2.5 rounded-xl shadow-[3px_3px_0px_0px_#0f172a] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#0f172a] transition cursor-pointer"
          >
            <Printer className="h-4 w-4 text-slate-800" />
            {showPrintPreview ? '작성지 폼 보기' : '인쇄용 PDF 양식보기'}
          </button>
        </div>
      </div>

      {showPrintPreview ? (
        /* PRINT / REPORT VIEW */
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 max-w-4xl mx-auto space-y-6 text-slate-800 print:p-0">
          <div className="text-center space-y-2 border-b-2 border-slate-800 pb-6">
            <h1 className="text-2xl font-black tracking-widest text-slate-900 underline underline-offset-8">CCP 디지털 위생 관리 검증 결과표</h1>
            <div className="flex justify-between text-xs text-slate-500 font-mono pt-4">
              <span>검수일자: {currentChecklist.date}</span>
              <span>작성기관: 예원고등학교 조리실</span>
              <span>출력시간: 2026-07-14</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl space-y-1">
              <span className="text-slate-400 block font-medium">검수책임자 / 작성원</span>
              <span className="font-bold text-slate-700">{currentChecklist.writer}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl space-y-1">
              <span className="text-slate-400 block font-medium">제출상태</span>
              <span className={`font-bold ${currentChecklist.isSubmitted ? 'text-emerald-600' : 'text-orange-500'}`}>
                {currentChecklist.isSubmitted ? '✅ 승인완료 (법적보존 효력 활성)' : '⚠️ 임시저장'}
              </span>
            </div>
          </div>

          <table className="w-full text-xs text-left border-collapse border border-slate-200 rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-slate-100 text-slate-600 border-b border-slate-200">
                <th className="p-3 font-semibold border-r border-slate-200">구분 (Control Point)</th>
                <th className="p-3 font-semibold border-r border-slate-200">검사 내용 및 법적 기준</th>
                <th className="p-3 font-semibold border-r border-slate-200 text-center">측정값</th>
                <th className="p-3 font-semibold border-r border-slate-200 text-center">판정</th>
                <th className="p-3 font-semibold">특이사항/조치사항</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="p-3 font-bold border-r border-slate-100 max-w-[150px]">{item.title}</td>
                  <td className="p-3 text-slate-500 border-r border-slate-100">
                    <p className="font-medium text-slate-700">{item.requirement}</p>
                    <p className="text-[10px] text-slate-400 mt-1">기준: {item.standard}</p>
                  </td>
                  <td className="p-3 text-center font-mono font-bold border-r border-slate-100 text-slate-800">
                    {item.value} {item.id !== 'ccp-1' ? '°C' : ''}
                  </td>
                  <td className="p-3 text-center border-r border-slate-100">
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                      item.status === '적합' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3 text-slate-500 italic">{item.remark || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {currentChecklist.isSubmitted && (
            <div className="pt-6 border-t border-slate-200 flex justify-between items-center bg-emerald-50/50 p-4 rounded-2xl">
              <div className="flex items-center gap-2 text-emerald-800">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span className="text-xs font-bold">위 대장은 조리종사원 서명과 타임스탬프가 날인되어 공공기관용 전자문서 보관기준을 준수합니다.</span>
              </div>
              <div className="text-right text-[10px] text-slate-400 font-mono">
                {currentChecklist.submittedAt && `서명시각: ${new Date(currentChecklist.submittedAt).toLocaleString()}`}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* EDITABLE FORM VIEW */
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="ccp-checklist-form">
          {/* Main Questions (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] space-y-4">
              <div className="flex items-center justify-between border-b-2 border-slate-100 pb-4">
                <h3 className="text-base font-black text-slate-900 flex items-center gap-1.5 font-display">
                  <FileText className="h-5 w-5 text-indigo-500 stroke-[2.5px]" />
                  일일 CCP 모니터링 입력란
                </h3>
                <span className="text-xs text-slate-600 font-extrabold font-mono bg-yellow-100 border-2 border-slate-900 px-2.5 py-1 rounded-lg">작성기준일: {currentChecklist.date}</span>
              </div>

              {items.map((item, index) => {
                const isTempCCP = item.id !== 'ccp-1';
                let hasAlert = false;
                let alertMsg = '';

                // Alert Logic for instant warnings!
                if (item.id === 'ccp-2') {
                  const num = parseFloat(item.value);
                  if (!isNaN(num) && num > 10) {
                    hasAlert = true;
                    alertMsg = '⚠️ 경고: 냉장 검수 온도가 10°C를 초과하였습니다! 즉시 납품 기사에게 회수 조치 및 재배송을 요구해 주세요.';
                  }
                } else if (item.id === 'ccp-3') {
                  const num = parseFloat(item.value);
                  if (!isNaN(num) && num < 85) {
                    hasAlert = true;
                    alertMsg = '⚠️ 경고: 조리 중심온도가 85°C 미만입니다! 식중독 유발 원인이 될 수 있으므로, 즉시 재가열을 지시하고 온도를 재측정 하십시오.';
                  }
                } else if (item.id === 'ccp-4') {
                  const num = parseFloat(item.value);
                  if (!isNaN(num) && num < 57) {
                    hasAlert = true;
                    alertMsg = '⚠️ 경고: 보온 배식 직전 온도가 57°C 미만으로 저하되었습니다! 식중독 균 증식 위험이 있으므로 워머 가동을 점검하십시오.';
                  }
                }

                return (
                  <div key={item.id} className="p-5 border-2 border-slate-900 rounded-2xl bg-slate-50/50 transition duration-150 space-y-4 shadow-[4px_4px_0px_0px_#0f172a]">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div>
                        <h4 className="text-sm font-black text-slate-900">{item.title}</h4>
                        <p className="text-xs text-slate-600 font-semibold">{item.requirement}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] font-black text-slate-800 bg-slate-100 border border-slate-300 px-2.5 py-1 rounded-md">
                          기준: {item.standard}
                        </span>
                        <select
                          disabled={currentChecklist.isSubmitted}
                          value={item.status}
                          onChange={(e) => handleStatusChange(item.id, e.target.value as '적합' | '부적합')}
                          className={`text-xs font-black px-2.5 py-1 rounded-lg border-2 focus:outline-none cursor-pointer ${
                            item.status === '적합' 
                              ? 'bg-emerald-50 text-emerald-800 border-slate-900' 
                              : 'bg-rose-50 text-rose-800 border-slate-900'
                          }`}
                        >
                          <option value="적합">적합</option>
                          <option value="부적합">부적합</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      {/* Measurement Value */}
                      <div className="sm:col-span-1">
                        <label className="text-[10px] font-black text-slate-700 block mb-1 uppercase tracking-wider">측정 및 점검값</label>
                        {item.id === 'ccp-1' ? (
                          <select
                            disabled={currentChecklist.isSubmitted}
                            value={item.value}
                            onChange={(e) => handleValueChange(item.id, e.target.value)}
                            className="w-full text-xs p-2.5 border-2 border-slate-900 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-400 bg-white font-bold cursor-pointer"
                          >
                            <option value="양호">양호</option>
                            <option value="미흡">미흡</option>
                            <option value="부적합">부적합</option>
                          </select>
                        ) : (
                          <div className="relative">
                            <input
                              disabled={currentChecklist.isSubmitted}
                              type="number"
                              step="0.1"
                              required
                              value={item.value}
                              onChange={(e) => handleValueChange(item.id, e.target.value)}
                              className="w-full text-xs p-2.5 pr-8 border-2 border-slate-900 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-400 font-mono font-black bg-white"
                            />
                            <span className="absolute right-3 top-3 text-xs text-slate-600 font-black font-mono">°C</span>
                          </div>
                        )}
                      </div>

                      {/* Remark */}
                      <div className="sm:col-span-2">
                        <label className="text-[10px] font-black text-slate-700 block mb-1 uppercase tracking-wider">비고 및 수정조치사항</label>
                        <input
                          disabled={currentChecklist.isSubmitted}
                          type="text"
                          value={item.remark}
                          onChange={(e) => handleRemarkChange(item.id, e.target.value)}
                          placeholder="특이사항이나 보완 작업 내용을 입력하세요"
                          className="w-full text-xs p-2.5 border-2 border-slate-900 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-400 font-bold bg-white"
                        />
                      </div>
                    </div>

                    {/* Interactive Warning Alert banner inside the card */}
                    {hasAlert && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-red-50 text-red-900 p-3.5 rounded-xl text-xs flex items-start gap-2 border-2 border-slate-900 mt-2 shadow-[2px_2px_0px_0px_#ef4444]"
                      >
                        <AlertTriangle className="h-4.5 w-4.5 shrink-0 text-red-500 mt-0.5" />
                        <span className="font-bold leading-relaxed">{alertMsg}</span>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar Panel for Submitting & Signature (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] space-y-6">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2 font-display">
                <PenTool className="h-5 w-5 text-indigo-500 stroke-[2.5px]" />
                일지 확인 및 법적 날인
              </h3>

              <div className="space-y-4 text-xs text-slate-600 leading-relaxed font-semibold">
                <p>
                  작성된 위생점검 기록 대장은 학교급식법 시행규칙에 근거하여 식중독 사고 예방을 위해 의무 보관해야 하는 공문서입니다. 정직하고 정확한 온도 기입이 필요합니다.
                </p>

                <div>
                  <label className="text-[10px] font-black text-slate-700 block mb-1 uppercase tracking-wider">검증 교사/영양사 성명</label>
                  <div className="relative">
                    <input
                      disabled={currentChecklist.isSubmitted}
                      type="text"
                      required
                      value={writer}
                      onChange={(e) => setWriter(e.target.value)}
                      className="w-full text-xs p-3 pl-9 border-2 border-slate-900 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-400 font-bold bg-white"
                    />
                    <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-500 stroke-[2.5px]" />
                  </div>
                </div>

                {/* Digital Signature Generator Pad */}
                <div className="space-y-2 border-2 border-dashed border-slate-900 p-4 rounded-2xl bg-slate-50 text-center shadow-[3px_3px_0px_0px_#0f172a]">
                  <span className="text-[10px] text-slate-500 font-black block uppercase tracking-wider">전자서명 보안키 생성</span>
                  {hasSignature ? (
                    <div className="bg-white p-3 border-2 border-slate-900 rounded-lg shadow-[2px_2px_0px_0px_#0f172a] text-center">
                      <p className="font-mono text-[10px] font-black text-emerald-700 truncate">{signature}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setSignature('');
                          setHasSignature(false);
                        }}
                        className="text-[9px] text-rose-500 hover:text-rose-600 font-black underline mt-2 block mx-auto cursor-pointer"
                      >
                        서명 취소
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={generateSignature}
                      className="text-xs bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-black py-2 px-4 rounded-xl border-2 border-slate-900 transition cursor-pointer shadow-[2px_2px_0px_0px_#0f172a]"
                    >
                      🖋️ 원클릭 간편서명 날인
                    </button>
                  )}
                </div>
              </div>

              {!currentChecklist.isSubmitted ? (
                <button
                  type="submit"
                  className={`w-full py-3.5 px-4 rounded-xl font-black text-slate-900 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    !hasSignature
                      ? 'bg-slate-100 text-slate-400 border-2 border-slate-300 cursor-not-allowed'
                      : 'bg-indigo-400 hover:bg-indigo-500 bento-btn'
                  }`}
                >
                  <ShieldCheck className="h-5 w-5" />
                  HACCP 최종 제출 및 잠금
                </button>
              ) : (
                <div className="bg-emerald-50 p-5 rounded-2xl border-2 border-slate-900 text-center space-y-2 shadow-[4px_4px_0px_0px_#10b981]">
                  <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto stroke-[2.5px]" />
                  <p className="text-sm font-black text-slate-950 font-display">식품안전 검증 완료</p>
                  <p className="text-[10px] text-slate-600 font-bold">
                    오늘의 CCP 검수 일지가 안전 데이터베이스에 최종 동기화되었습니다. (수정 불가)
                  </p>
                </div>
              )}
            </div>

            {/* Quick Warning Checklist status Card */}
            <div className="bg-white p-6 rounded-3xl border-2.5 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] space-y-4">
              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2 font-display">
                <AlertTriangle className="h-5 w-5 text-amber-500 stroke-[2.5px]" />
                식안 위험 탐지 로그
              </h4>

              <div className="space-y-2 text-xs font-bold">
                <div className="flex justify-between items-center py-2.5 border-b-2 border-slate-100">
                  <span className="text-slate-600">냉장 차량온도(CCP 2)</span>
                  <span className={`font-mono font-black ${ccp2Temp > 10 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {ccp2Temp > 10 ? '기준 초과 (🚨)' : '안전 (10°C 이하)'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2.5 border-b-2 border-slate-100">
                  <span className="text-slate-600">가열 살균온도(CCP 3)</span>
                  <span className={`font-mono font-black ${ccp3Temp < 85 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {ccp3Temp < 85 ? '살균 부족 (🚨)' : '안전 (85°C 이상)'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="text-slate-600">배식대 보온온도(CCP 4)</span>
                  <span className={`font-mono font-black ${ccp4Temp < 57 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {ccp4Temp < 57 ? '온도 미달 (🚨)' : '안전 (57°C 이상)'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  Copy,
  ExternalLink,
  KeyRound,
  LogOut,
  Plus,
  Send,
  Trash2,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { safePublicLabel } from '../lib/userDisplay';
import {
  createAssignment,
  createClass,
  createMaterial,
  deleteAssignment,
  deleteClass,
  deleteMaterial,
  fetchClassAllSubmissions,
  fetchClassAssignments,
  fetchClassMaterials,
  fetchClassMembers,
  fetchStudentEnrollments,
  fetchTeacherClasses,
  joinClassByCode,
  leaveClass,
  upsertSubmission,
} from '../lib/classroomApi';
import type {
  AppView,
  AssignmentSubmission,
  ClassAssignment,
  ClassEnrollment,
  ClassMaterial,
  ClassMember,
  Classroom,
  GradeLevel,
  SchoolStage,
  SubmissionStatus,
  TrackLang,
} from '../types';

interface TeacherClassesPageProps {
  onOpenAuth: (reason?: string) => void;
  onNavigateAssignment: (assignment: {
    targetView: AppView;
    targetGrade?: GradeLevel;
    targetUnitKey?: string;
    targetLang?: TrackLang;
  }) => void;
}

function gradeToStage(grade: GradeLevel): SchoolStage {
  if (grade <= 4) return 'primary';
  if (grade <= 8) return 'middle';
  return 'high';
}

const ALL_GRADES: GradeLevel[] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const TeacherClassesPage: React.FC<TeacherClassesPageProps> = ({
  onOpenAuth,
  onNavigateAssignment,
}) => {
  const { user, profile, isTeacher, awardXp } = useAuth();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Teacher state
  const [classes, setClasses] = useState<Classroom[]>([]);
  const [activeClassId, setActiveClassId] = useState<string | null>(null);
  const [members, setMembers] = useState<ClassMember[]>([]);
  const [materials, setMaterials] = useState<ClassMaterial[]>([]);
  const [assignments, setAssignments] = useState<ClassAssignment[]>([]);
  const [submissionsMap, setSubmissionsMap] = useState<Record<string, AssignmentSubmission[]>>({});
  const [loadingTeacher, setLoadingTeacher] = useState(false);

  // Teacher forms
  const [showCreateClass, setShowCreateClass] = useState(false);
  const [className, setClassName] = useState('');
  const [classGrade, setClassGrade] = useState<GradeLevel>(5);
  const [classLang, setClassLang] = useState<TrackLang | 'both'>('en');
  const [classDesc, setClassDesc] = useState('');

  const [teacherTab, setTeacherTab] = useState<'overview' | 'assignments' | 'materials' | 'students'>('overview');

  const [matTitle, setMatTitle] = useState('');
  const [matContent, setMatContent] = useState('');
  const [matCategory, setMatCategory] = useState<ClassMaterial['category']>('grammar');
  const [matLink, setMatLink] = useState('');

  const [asgTitle, setAsgTitle] = useState('');
  const [asgInstructions, setAsgInstructions] = useState('');
  const [asgTargetType, setAsgTargetType] = useState<ClassAssignment['targetType']>('unit');
  const [asgTargetView, setAsgTargetView] = useState<AppView>('units');
  const [asgTargetGrade, setAsgTargetGrade] = useState<GradeLevel>(5);
  const [asgTargetLang, setAsgTargetLang] = useState<TrackLang>('en');
  const [asgDueDate, setAsgDueDate] = useState('');
  const [asgXp, setAsgXp] = useState(50);

  // Student state
  const [enrollments, setEnrollments] = useState<ClassEnrollment[]>([]);
  const [activeEnrollId, setActiveEnrollId] = useState<string | null>(null);
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [loadingStudent, setLoadingStudent] = useState(false);

  const flash = (msg: string) => {
    setStatusMessage(msg);
    setErrorMsg(null);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const loadTeacherData = useCallback(async () => {
    if (!user || !isTeacher) return;
    setLoadingTeacher(true);
    try {
      const list = await fetchTeacherClasses(user.uid);
      setClasses(list);
      setActiveClassId((prev) => (prev && list.some((c) => c.id === prev) ? prev : list[0]?.id ?? null));
    } catch {
      setErrorMsg('Sınıflar yüklenirken bir hata oluştu.');
    } finally {
      setLoadingTeacher(false);
    }
  }, [user, isTeacher]);

  const loadTeacherClassDetail = useCallback(async (cid: string) => {
    try {
      const [mems, mats, asgs] = await Promise.all([
        fetchClassMembers(cid),
        fetchClassMaterials(cid),
        fetchClassAssignments(cid),
      ]);
      setMembers(mems);
      setMaterials(mats);
      setAssignments(asgs);
      if (asgs.length > 0) {
        const subs = await fetchClassAllSubmissions(cid, asgs);
        setSubmissionsMap(subs);
      } else {
        setSubmissionsMap({});
      }
    } catch {
      setErrorMsg('Sınıf detayları alınamadı.');
    }
  }, []);

  const loadStudentData = useCallback(async () => {
    if (!user || isTeacher) return;
    setLoadingStudent(true);
    try {
      const list = await fetchStudentEnrollments(user.uid);
      setEnrollments(list);
      setActiveEnrollId((prev) =>
        prev && list.some((c) => c.classId === prev) ? prev : list[0]?.classId ?? null
      );
    } catch {
      setErrorMsg('Sınıf kayıtlarınız yüklenemedi.');
    } finally {
      setLoadingStudent(false);
    }
  }, [user, isTeacher]);

  const loadStudentClassDetail = useCallback(async (cid: string) => {
    try {
      const [mats, asgs] = await Promise.all([
        fetchClassMaterials(cid),
        fetchClassAssignments(cid),
      ]);
      setMaterials(mats);
      setAssignments(asgs);
      if (asgs.length > 0) {
        const subs = await fetchClassAllSubmissions(cid, asgs);
        setSubmissionsMap(subs);
      } else {
        setSubmissionsMap({});
      }
    } catch {
      setErrorMsg('Ödevler yüklenirken bir sorun oluştu.');
    }
  }, []);

  useEffect(() => {
    if (isTeacher) void loadTeacherData();
    else if (user) void loadStudentData();
  }, [user, isTeacher, loadTeacherData, loadStudentData]);

  useEffect(() => {
    if (isTeacher && activeClassId) void loadTeacherClassDetail(activeClassId);
  }, [isTeacher, activeClassId, loadTeacherClassDetail]);

  useEffect(() => {
    if (!isTeacher && activeEnrollId) void loadStudentClassDetail(activeEnrollId);
  }, [isTeacher, activeEnrollId, loadStudentClassDetail]);

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E0F2F4] text-[#065666]">
          <Users className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-extrabold text-[#0F172A]">Sınıflarım & Ödev Takibi</h1>
        <p className="text-sm text-[#475569]">
          Öğretmen olarak sınıf oluşturup görev ve materyal paylaşmak, öğrenci olarak sınıf kodunuzla katılıp ödevlerinizi takip etmek için giriş yapın.
        </p>
        <button
          type="button"
          onClick={() => onOpenAuth('Sınıf ve ödev özelliklerini kullanmak için giriş yapın.')}
          className="rounded-xl bg-[#065666] px-6 py-3 text-sm font-bold text-white hover:bg-[#04414D]"
        >
          Giriş Yap / Üye Ol
        </button>
      </div>
    );
  }

  const activeClass = classes.find((c) => c.id === activeClassId) ?? null;

  const handleCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!className.trim()) return;
    try {
      const created = await createClass({
        teacherUid: user.uid,
        teacherName: profile?.username || safePublicLabel(profile?.displayName, 'Öğretmen'),
        name: className.trim(),
        gradeLevel: classGrade,
        schoolStage: gradeToStage(classGrade),
        language: classLang,
        description: classDesc.trim(),
      });
      setClasses((prev) => [created, ...prev]);
      setActiveClassId(created.id);
      setClassName('');
      setClassDesc('');
      setShowCreateClass(false);
      flash(`"${created.name}" sınıfı oluşturuldu! Katılım kodu: ${created.joinCode}`);
    } catch {
      setErrorMsg('Sınıf oluşturulamadı.');
    }
  };

  const handleCreateMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClass || !matTitle.trim() || !matContent.trim()) return;
    try {
      const created = await createMaterial({
        classId: activeClass.id,
        teacherUid: user.uid,
        title: matTitle.trim(),
        content: matContent.trim(),
        category: matCategory,
        linkUrl: matLink.trim() || undefined,
      });
      setMaterials((prev) => [created, ...prev]);
      setMatTitle('');
      setMatContent('');
      setMatLink('');
      flash('Materyal sınıfa gönderildi.');
    } catch {
      setErrorMsg('Materyal gönderilemedi.');
    }
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClass || !asgTitle.trim()) return;
    try {
      const created = await createAssignment({
        classId: activeClass.id,
        teacherUid: user.uid,
        title: asgTitle.trim(),
        instructions: asgInstructions.trim(),
        targetType: asgTargetType,
        targetView: asgTargetView,
        targetGrade: asgTargetGrade,
        targetLang: asgTargetLang,
        dueDate: asgDueDate || 'Belirtilmedi',
        xpReward: asgXp,
      });
      setAssignments((prev) => [created, ...prev]);
      setAsgTitle('');
      setAsgInstructions('');
      setAsgDueDate('');
      flash('Görev öğrencilere atandı.');
    } catch {
      setErrorMsg('Görev atanamadı.');
    }
  };

  const getStatusForStudent = (assignmentId: string, studentUid: string): SubmissionStatus => {
    const subs = submissionsMap[assignmentId] || [];
    return subs.find((s) => s.studentUid === studentUid)?.status ?? 'not_started';
  };

  // Teacher summary metrics
  const totalSlots = members.length * assignments.length;
  const totalCompletedSlots = assignments.reduce((acc, a) => {
    const subs = submissionsMap[a.id] || [];
    return acc + subs.filter((s) => s.status === 'completed').length;
  }, 0);
  const completionRate = totalSlots > 0 ? Math.round((totalCompletedSlots / totalSlots) * 100) : 0;

  // Teacher View
  if (isTeacher) {
    return (
      <div className="page-container py-8 space-y-6 animate-fade-up">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0F172A]">Sınıflarım (Öğretmen Paneli)</h1>
            <p className="text-sm text-[#475569]">
              Birden fazla sınıf oluşturun, materyal ve görev atayın, öğrencilerin ödev durumlarını anlık takip edin.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreateClass((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#065666] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#04414D]"
          >
            <Plus className="h-4 w-4" /> Yeni Sınıf Oluştur
          </button>
        </div>

        {statusMessage && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800">
            {statusMessage}
          </div>
        )}
        {errorMsg && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-800">
            {errorMsg}
          </div>
        )}

        {showCreateClass && (
          <form
            onSubmit={handleCreateClass}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm space-y-4"
          >
            <h2 className="text-base font-extrabold text-[#0F172A]">Yeni Sınıf Bilgileri</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <input
                type="text"
                required
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="Örn: 6-A İngilizce"
                className="rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#065666]"
              />
              <select
                value={classGrade}
                onChange={(e) => setClassGrade(Number(e.target.value) as GradeLevel)}
                className="rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#065666]"
              >
                {ALL_GRADES.map((g) => (
                  <option key={g} value={g}>{g}. Sınıf</option>
                ))}
              </select>
              <select
                value={classLang}
                onChange={(e) => setClassLang(e.target.value as TrackLang | 'both')}
                className="rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#065666]"
              >
                <option value="en">İngilizce</option>
                <option value="de">Almanca</option>
                <option value="both">İngilizce + Almanca</option>
              </select>
            </div>
            <input
              type="text"
              value={classDesc}
              onChange={(e) => setClassDesc(e.target.value)}
              placeholder="Kısa açıklama (opsiyonel)"
              className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#065666]"
            />
            <div className="flex gap-2">
              <button type="submit" className="rounded-xl bg-[#065666] px-5 py-2 text-sm font-bold text-white">
                Oluştur
              </button>
              <button
                type="button"
                onClick={() => setShowCreateClass(false)}
                className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700"
              >
                İptal
              </button>
            </div>
          </form>
        )}

        {/* Class cards selector */}
        {loadingTeacher ? (
          <div className="h-28 animate-pulse rounded-2xl bg-slate-100" />
        ) : classes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-2">
            <Users className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="text-base font-extrabold text-slate-700">Henüz sınıf oluşturmadınız</h3>
            <p className="text-sm text-slate-500">Yukarıdaki "Yeni Sınıf Oluştur" butonuna tıklayarak ilk sınıfınızı açın.</p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
            {/* Left sidebar class list */}
            <div className="space-y-2.5">
              {classes.map((cls) => {
                const active = cls.id === activeClassId;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => setActiveClassId(cls.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-[#065666] bg-[#E0F2F4]/60 shadow-sm'
                        : 'border-[#E2E8F0] bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-extrabold text-[#0F172A]">{cls.name}</div>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                        {cls.gradeLevel}. Sınıf
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-[#475569]">
                      <span className="inline-flex items-center gap-1 font-mono font-bold text-[#065666]">
                        <KeyRound className="h-3.5 w-3.5" /> {cls.joinCode}
                      </span>
                      <span>{cls.language === 'both' ? 'EN/DE' : cls.language.toUpperCase()}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right class workspace */}
            {activeClass && (
              <div className="space-y-5">
                {/* Class banner */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-extrabold text-[#0F172A]">{activeClass.name}</h2>
                      <p className="text-xs text-[#64748B]">{activeClass.description || 'Aktif sınıf çalışma alanı'}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard?.writeText(activeClass.joinCode);
                          flash(`Katılım kodu kopyalandı: ${activeClass.joinCode}`);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#E0F2F4] px-3 py-2 text-xs font-extrabold text-[#065666]"
                      >
                        <Copy className="h-3.5 w-3.5" /> Kod: {activeClass.joinCode}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteClass(activeClass.id, activeClass.joinCode);
                          await loadTeacherData();
                          flash('Sınıf silindi.');
                        }}
                        className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Sil
                      </button>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div className="rounded-xl bg-slate-50 p-3 text-center">
                      <div className="text-xl font-extrabold text-[#0F172A] tabular-nums">{members.length}</div>
                      <div className="text-[11px] font-bold text-[#64748B]">Öğrenci</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3 text-center">
                      <div className="text-xl font-extrabold text-[#0F172A] tabular-nums">{assignments.length}</div>
                      <div className="text-[11px] font-bold text-[#64748B]">Atanan Görev</div>
                    </div>
                    <div className="rounded-xl bg-[#ECFDF5] p-3 text-center">
                      <div className="text-xl font-extrabold text-[#047857] tabular-nums">%{completionRate}</div>
                      <div className="text-[11px] font-bold text-[#047857]">Tamamlanma</div>
                    </div>
                  </div>

                  {/* Sub tabs */}
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                    {(
                      [
                        { id: 'overview', label: 'Özet & İstatistik', icon: BarChart3 },
                        { id: 'students', label: 'Öğrenci Listesi', icon: Users },
                        { id: 'assignments', label: 'Görevler', icon: ClipboardList },
                        { id: 'materials', label: 'Materyaller', icon: BookOpen },
                      ] as const
                    ).map((t) => {
                      const Icon = t.icon;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTeacherTab(t.id)}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                            teacherTab === t.id
                              ? 'bg-[#065666] text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" /> {t.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Overview Tab */}
                {teacherTab === 'overview' && (
                  <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm space-y-4">
                    <h3 className="text-base font-extrabold text-[#0F172A]">Görev Tamamlama Özeti</h3>
                    {assignments.length === 0 ? (
                      <p className="text-sm text-[#64748B]">Henüz görev atanmadı. "Görevler" sekmesinden ilk ödevi ekleyin.</p>
                    ) : (
                      <div className="space-y-3">
                        {assignments.map((a) => {
                          const subs = submissionsMap[a.id] || [];
                          const doneCount = subs.filter((s) => s.status === 'completed').length;
                          const inProgCount = subs.filter((s) => s.status === 'in_progress').length;
                          const notStartedCount = Math.max(0, members.length - doneCount - inProgCount);
                          const pct = members.length > 0 ? Math.round((doneCount / members.length) * 100) : 0;
                          return (
                            <div key={a.id} className="rounded-xl border border-slate-200 p-4 space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-bold text-[#0F172A]">{a.title}</span>
                                <span className="text-xs font-bold text-[#047857] tabular-nums">
                                  %{pct} ({doneCount}/{members.length})
                                </span>
                              </div>
                              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                                <div className="h-full rounded-full bg-[#047857]" style={{ width: `${pct}%` }} />
                              </div>
                              <div className="flex flex-wrap gap-4 text-xs font-semibold">
                                <span className="text-emerald-700">Tamamladı: {doneCount}</span>
                                <span className="text-amber-700">Devam Ediyor: {inProgCount}</span>
                                <span className="text-slate-500">Yapmadı: {notStartedCount}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Students Tab sorted by completion status */}
                {teacherTab === 'students' && (
                  <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm space-y-4">
                    <h3 className="text-base font-extrabold text-[#0F172A]">Öğrenci Ödev Durumu</h3>
                    {members.length === 0 ? (
                      <p className="text-sm text-[#64748B]">
                        Henüz öğrenci katılmadı. Öğrencilerinizle <strong>{activeClass.joinCode}</strong> kodunu paylaşın.
                      </p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[560px] text-left text-sm">
                          <thead className="border-b border-slate-200 text-xs font-extrabold uppercase text-[#64748B]">
                            <tr>
                              <th className="py-2.5 pr-4">Öğrenci</th>
                              <th className="py-2.5 px-3">Tamamlanan Ödev</th>
                              <th className="py-2.5 px-3">Durum</th>
                              <th className="py-2.5 pl-3 text-right">XP</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {[...members]
                              .map((m) => {
                                const done = assignments.filter((a) => getStatusForStudent(a.id, m.uid) === 'completed').length;
                                const inProg = assignments.filter((a) => getStatusForStudent(a.id, m.uid) === 'in_progress').length;
                                return { m, done, inProg };
                              })
                              .sort((a, b) => b.done - a.done || b.inProg - a.inProg)
                              .map(({ m, done, inProg }) => {
                                const statusLabel =
                                  assignments.length > 0 && done === assignments.length
                                    ? 'Tamamladı'
                                    : done > 0 || inProg > 0
                                    ? 'Devam Ediyor'
                                    : 'Yapmadı';
                                const statusCls =
                                  statusLabel === 'Tamamladı'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : statusLabel === 'Devam Ediyor'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-slate-100 text-slate-600';
                                return (
                                  <tr key={m.uid}>
                                    <td className="py-3 pr-4 font-bold text-[#0F172A]">
                                      {safePublicLabel(m.displayName, 'Öğrenci')}
                                    </td>
                                    <td className="py-3 px-3 tabular-nums text-[#475569]">
                                      {done} / {assignments.length}
                                    </td>
                                    <td className="py-3 px-3">
                                      <span className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-bold ${statusCls}`}>
                                        {statusLabel}
                                      </span>
                                    </td>
                                    <td className="py-3 pl-3 text-right font-extrabold text-[#065666] tabular-nums">
                                      {m.xp.toLocaleString('tr-TR')} XP
                                    </td>
                                  </tr>
                                );
                              })}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                {/* Assignments Tab */}
                {teacherTab === 'assignments' && (
                  <div className="space-y-4">
                    <form
                      onSubmit={handleCreateAssignment}
                      className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm space-y-3"
                    >
                      <h3 className="text-base font-extrabold text-[#0F172A]">Yeni Görev Ata</h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          required
                          value={asgTitle}
                          onChange={(e) => setAsgTitle(e.target.value)}
                          placeholder="Görev başlığı (Örn: Unit 2 Kelime Testi)"
                          className="rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm outline-none focus:border-[#065666]"
                        />
                        <select
                          value={asgTargetType}
                          onChange={(e) => {
                            const val = e.target.value as ClassAssignment['targetType'];
                            setAsgTargetType(val);
                            if (val === 'game') setAsgTargetView('games');
                            else if (val === 'exam') setAsgTargetView('exams');
                            else if (val === 'course') setAsgTargetView(asgTargetLang === 'de' ? 'german' : 'english');
                            else setAsgTargetView('units');
                          }}
                          className="rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm"
                        >
                          <option value="unit">Ünite / Ders</option>
                          <option value="vocab">Kelime Çalışması (100+)</option>
                          <option value="game">Oyun</option>
                          <option value="course">CEFR Kur (EN/DE)</option>
                          <option value="exam">Sınav / Quiz</option>
                        </select>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-4">
                        <select
                          value={asgTargetGrade}
                          onChange={(e) => setAsgTargetGrade(Number(e.target.value) as GradeLevel)}
                          className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm"
                        >
                          {ALL_GRADES.map((g) => (
                            <option key={g} value={g}>{g}. Sınıf</option>
                          ))}
                        </select>
                        <select
                          value={asgTargetLang}
                          onChange={(e) => setAsgTargetLang(e.target.value as TrackLang)}
                          className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm"
                        >
                          <option value="en">İngilizce</option>
                          <option value="de">Almanca</option>
                        </select>
                        <input
                          type="date"
                          value={asgDueDate}
                          onChange={(e) => setAsgDueDate(e.target.value)}
                          className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm"
                        />
                        <input
                          type="number"
                          min={10}
                          max={200}
                          value={asgXp}
                          onChange={(e) => setAsgXp(Number(e.target.value))}
                          className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm"
                          placeholder="XP"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={asgInstructions}
                        onChange={(e) => setAsgInstructions(e.target.value)}
                        placeholder="Öğrencilere yönerge..."
                        className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm outline-none focus:border-[#065666]"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#065666] px-5 py-2 text-sm font-bold text-white"
                      >
                        <Send className="h-4 w-4" /> Görevi Gönder
                      </button>
                    </form>

                    <div className="space-y-3">
                      {assignments.map((a) => (
                        <div key={a.id} className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-extrabold text-[#0F172A]">{a.title}</h4>
                              <p className="mt-1 text-xs text-[#475569]">{a.instructions}</p>
                              <div className="mt-2 flex flex-wrap gap-3 text-[11px] font-bold text-[#64748B]">
                                <span>Son Tarih: {a.dueDate}</span>
                                <span className="text-[#047857]">+{a.xpReward} XP</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteAssignment(activeClass.id, a.id);
                                setAssignments((prev) => prev.filter((item) => item.id !== a.id));
                                flash('Görev silindi.');
                              }}
                              className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                              aria-label="Görevi sil"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Materials Tab */}
                {teacherTab === 'materials' && (
                  <div className="space-y-4">
                    <form
                      onSubmit={handleCreateMaterial}
                      className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm space-y-3"
                    >
                      <h3 className="text-base font-extrabold text-[#0F172A]">Materyal Paylaş</h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          required
                          value={matTitle}
                          onChange={(e) => setMatTitle(e.target.value)}
                          placeholder="Başlık"
                          className="rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm"
                        />
                        <select
                          value={matCategory}
                          onChange={(e) => setMatCategory(e.target.value as ClassMaterial['category'])}
                          className="rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm"
                        >
                          <option value="grammar">Dil Bilgisi</option>
                          <option value="vocabulary">Kelime Listesi</option>
                          <option value="reading">Okuma</option>
                          <option value="listening">Dinleme</option>
                          <option value="video">Video</option>
                          <option value="link">Bağlantı</option>
                        </select>
                      </div>
                      <textarea
                        rows={3}
                        required
                        value={matContent}
                        onChange={(e) => setMatContent(e.target.value)}
                        placeholder="Notlar veya açıklama..."
                        className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm"
                      />
                      <input
                        type="url"
                        value={matLink}
                        onChange={(e) => setMatLink(e.target.value)}
                        placeholder="Harici bağlantı URL (opsiyonel)"
                        className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm"
                      />
                      <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[#065666] px-5 py-2 text-sm font-bold text-white">
                        <Send className="h-4 w-4" /> Paylaş
                      </button>
                    </form>

                    <div className="space-y-3">
                      {materials.map((m) => (
                        <div key={m.id} className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-extrabold text-[#0F172A]">{m.title}</h4>
                              <p className="mt-1 whitespace-pre-line text-sm text-[#475569]">{m.content}</p>
                              {m.linkUrl && (
                                <a
                                  href={m.linkUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#065666] hover:underline"
                                >
                                  Kaynağı Aç <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteMaterial(activeClass.id, m.id);
                                setMaterials((prev) => prev.filter((item) => item.id !== m.id));
                              }}
                              className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Student View
  const activeEnrollment = enrollments.find((e) => e.classId === activeEnrollId) ?? null;

  return (
    <div className="page-container py-8 space-y-6 animate-fade-up">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-extrabold text-[#0F172A]">Sınıfım & Ödevlerim</h1>
        <p className="text-sm text-[#475569]">
          Öğretmeninizin paylaştığı 6 haneli katılım kodu ile sınıfa katılın ve görevlerinizi tamamlayarak XP kazanın.
        </p>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!joinCodeInput.trim()) return;
            try {
              const joined = await joinClassByCode({
                code: joinCodeInput.trim(),
                studentUid: user.uid,
                studentName: profile?.username || safePublicLabel(profile?.displayName, 'Öğrenci'),
                studentGrade: (profile?.selectedGrade as GradeLevel) || 5,
                studentXp: profile?.xp ?? 0,
              });
              setJoinCodeInput('');
              await loadStudentData();
              setActiveEnrollId(joined.classId);
              flash(`"${joined.className}" sınıfına katıldınız!`);
            } catch {
              setErrorMsg('Sınıf kodu bulunamadı veya katılım başarısız.');
            }
          }}
          className="mt-4 flex flex-wrap gap-2"
        >
          <input
            type="text"
            value={joinCodeInput}
            onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
            placeholder="6 haneli sınıf kodu (Örn: ABC123)"
            maxLength={8}
            className="w-64 rounded-xl border border-[#E2E8F0] px-4 py-2.5 font-mono text-sm font-bold uppercase outline-none focus:border-[#065666]"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#065666] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#04414D]"
          >
            Sınıfa Katıl
          </button>
        </form>
      </div>

      {statusMessage && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800">
          {statusMessage}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-800">
          {errorMsg}
        </div>
      )}

      {loadingStudent ? (
        <div className="h-32 animate-pulse rounded-2xl bg-slate-100" />
      ) : enrollments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-2">
          <AlertCircle className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="text-base font-extrabold text-slate-700">Henüz bir sınıfa katılmadınız</h3>
          <p className="text-sm text-slate-500">Öğretmeninizden aldığınız 6 haneli kodu yukarıya girerek başlayın.</p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {enrollments.map((enr) => (
              <button
                key={enr.classId}
                type="button"
                onClick={() => setActiveEnrollId(enr.classId)}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                  enr.classId === activeEnrollId
                    ? 'bg-[#065666] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#475569]'
                }`}
              >
                {enr.className}
              </button>
            ))}
          </div>

          {activeEnrollment && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0F172A]">{activeEnrollment.className}</h2>
                  <p className="text-xs text-[#64748B]">Öğretmen: {activeEnrollment.teacherName}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await leaveClass(user.uid, activeEnrollment.classId);
                    await loadStudentData();
                    flash('Sınıftan ayrıldınız.');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-rose-50 hover:text-rose-700"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sınıftan Ayrıl
                </button>
              </div>

              {/* Student Assignments */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm space-y-3">
                <h3 className="text-base font-extrabold text-[#0F172A]">Atanan Ödevler</h3>
                {assignments.length === 0 ? (
                  <p className="text-sm text-[#64748B]">Henüz atanmış ödev bulunmuyor.</p>
                ) : (
                  assignments.map((a) => {
                    const status = getStatusForStudent(a.id, user.uid);
                    const done = status === 'completed';
                    return (
                      <div key={a.id} className="rounded-xl border border-slate-200 p-4 space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h4 className="font-extrabold text-[#0F172A]">{a.title}</h4>
                            <p className="mt-0.5 text-sm text-[#475569]">{a.instructions}</p>
                            <div className="mt-1.5 flex flex-wrap gap-3 text-xs font-bold text-[#64748B]">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" /> {a.dueDate}
                              </span>
                              <span className="text-[#047857]">+{a.xpReward} XP</span>
                            </div>
                          </div>
                          <span
                            className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                              done ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {done ? 'Tamamlandı' : 'Bekliyor'}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onNavigateAssignment({
                                targetView: a.targetView,
                                targetGrade: a.targetGrade,
                                targetUnitKey: a.targetUnitKey,
                                targetLang: a.targetLang,
                              })
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#E0F2F4] px-3.5 py-2 text-xs font-bold text-[#065666] hover:bg-teal-100"
                          >
                            <ExternalLink className="h-3.5 w-3.5" /> Etkinliğe Git
                          </button>
                          {!done && (
                            <button
                              type="button"
                              onClick={async () => {
                                await upsertSubmission({
                                  classId: activeEnrollment.classId,
                                  assignmentId: a.id,
                                  studentUid: user.uid,
                                  studentName: profile?.username || safePublicLabel(profile?.displayName, 'Öğrenci'),
                                  status: 'completed',
                                  score: 100,
                                });
                                await awardXp({
                                  amount: a.xpReward,
                                  stage: gradeToStage(a.targetGrade || activeEnrollment.gradeLevel),
                                  lang: a.targetLang || 'en',
                                });
                                await loadStudentClassDetail(activeEnrollment.classId);
                                flash(`Ödev tamamlandı! +${a.xpReward} XP kazandınız.`);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#047857] px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" /> Tamamladım (+{a.xpReward} XP)
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Student Materials */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm space-y-3">
                <h3 className="text-base font-extrabold text-[#0F172A]">Öğretmen Materyalleri</h3>
                {materials.length === 0 ? (
                  <p className="text-sm text-[#64748B]">Henüz paylaşılan materyal yok.</p>
                ) : (
                  materials.map((m) => (
                    <div key={m.id} className="rounded-xl border border-slate-200 p-4">
                      <h4 className="font-extrabold text-[#0F172A]">{m.title}</h4>
                      <p className="mt-1 whitespace-pre-line text-sm text-[#475569]">{m.content}</p>
                      {m.linkUrl && (
                        <a
                          href={m.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#065666] hover:underline"
                        >
                          Kaynağı Aç <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

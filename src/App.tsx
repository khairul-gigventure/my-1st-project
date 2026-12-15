import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TRANSLATIONS } from './i18n';
import type { AppView, Language, OvertimeSession, StaffMember } from './types';
import { loadStaffRecords, saveStaffRecords } from './data/initialData';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { AutoKiraFormView } from './components/AutoKiraFormView';
import { SlipView } from './components/SlipView';
import { StaffListView } from './components/StaffListView';
import { Toast, type ToastState } from './components/Toast';

export default function App() {
  const [lang, setLang] = useState<Language>('BM');
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [staffList, setStaffList] = useState<StaffMember[]>(() =>
    loadStaffRecords()
  );
  const [activeStaffId, setActiveStaffId] = useState<string>(
    () => loadStaffRecords()[0]?.id ?? 'staff-1'
  );
  const [toast, setToast] = useState<ToastState>({
    message: '',
    tone: 'info',
    visible: false,
  });
  const toastTimerRef = useRef<number | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    saveStaffRecords(staffList);
  }, [staffList]);

  useEffect(() => {
    document.documentElement.lang = lang === 'BM' ? 'ms' : 'en';
  }, [lang]);

  const showToast = useCallback(
    (message: string, tone: 'info' | 'success' = 'info') => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ message, tone, visible: true });
      toastTimerRef.current = window.setTimeout(() => {
        setToast((prev) => ({ ...prev, visible: false }));
      }, 2800);
    },
    []
  );

  const activeStaff = useMemo(
    () => staffList.find((s) => s.id === activeStaffId) ?? staffList[0],
    [staffList, activeStaffId]
  );

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartCalculate = (staffId?: string) => {
    const targetId =
      staffId ??
      staffList.find((s) => s.status === 'pending')?.id ??
      staffList[0]?.id ??
      '';
    setActiveStaffId(targetId);
    setCurrentView('calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewSlip = (staffId: string) => {
    setActiveStaffId(staffId);
    setCurrentView('slip');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveStaffSessions = (
    staffId: string,
    sessions: OvertimeSession[]
  ) => {
    setStaffList((prev) =>
      prev.map((staff) =>
        staff.id === staffId
          ? {
              ...staff,
              sessions,
              status: sessions.length > 0 ? 'completed' : 'pending',
            }
          : staff
      )
    );
  };

  const handleAddStaff = (data: {
    name: string;
    role: string;
    hourlyRate: number;
  }) => {
    const nextNum = 42 + staffList.length;
    const newStaff: StaffMember = {
      id: `staff-${Date.now()}`,
      name: data.name,
      role: data.role,
      hourlyRate: data.hourlyRate,
      avatarTone: 'blue',
      status: 'pending',
      referenceNo: `OT-202612-${String(nextNum).padStart(4, '0')}`,
      sessions: [],
    };
    setStaffList((prev) => [newStaff, ...prev]);
    showToast(t.toastStaffAdded, 'success');
  };

  const handleUpdateStaff = (
    id: string,
    data: { name: string; role: string; hourlyRate: number }
  ) => {
    setStaffList((prev) =>
      prev.map((staff) =>
        staff.id === id
          ? {
              ...staff,
              name: data.name,
              role: data.role,
              hourlyRate: data.hourlyRate,
            }
          : staff
      )
    );
    showToast(t.toastStaffUpdated, 'success');
  };

  const handleDeleteStaff = (id: string) => {
    setStaffList((prev) => prev.filter((staff) => staff.id !== id));
    showToast(t.toastStaffDeleted, 'info');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9fb] text-[#191c1e] pb-16 md:pb-0">
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenCalculator={() => handleStartCalculate()}
        lang={lang}
        onChangeLang={setLang}
        t={t}
      />

      {currentView === 'dashboard' && (
        <DashboardView
          staffList={staffList}
          lang={lang}
          t={t}
          onStartCalculate={handleStartCalculate}
          onViewSlip={handleViewSlip}
        />
      )}

      {currentView === 'calculator' && (
        <AutoKiraFormView
          staffList={staffList}
          initialStaffId={activeStaffId}
          lang={lang}
          t={t}
          onBackToDashboard={() => handleNavigate('dashboard')}
          onSaveStaffSessions={handleSaveStaffSessions}
          onViewSlip={handleViewSlip}
          onNotify={showToast}
        />
      )}

      {currentView === 'slip' && activeStaff && (
        <SlipView
          staff={activeStaff}
          lang={lang}
          t={t}
          onBackToDashboard={() => handleNavigate('dashboard')}
          onEditCalculation={(staffId) => handleStartCalculate(staffId)}
          onNotify={showToast}
        />
      )}

      {currentView === 'staff' && (
        <StaffListView
          staffList={staffList}
          lang={lang}
          t={t}
          onAddStaff={handleAddStaff}
          onUpdateStaff={handleUpdateStaff}
          onDeleteStaff={handleDeleteStaff}
        />
      )}

      <Toast toast={toast} />
    </div>
  );
}

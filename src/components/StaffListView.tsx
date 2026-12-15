import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import type { Language, StaffMember } from '../types';
import type { Translations } from '../i18n';
import { getInitials } from '../utils/ot';

interface StaffListViewProps {
  staffList: StaffMember[];
  lang: Language;
  t: Translations;
  onAddStaff: (data: { name: string; role: string; hourlyRate: number }) => void;
  onUpdateStaff: (
    id: string,
    data: { name: string; role: string; hourlyRate: number }
  ) => void;
  onDeleteStaff: (id: string) => void;
}

export function StaffListView({
  staffList,
  lang,
  t,
  onAddStaff,
  onUpdateStaff,
  onDeleteStaff,
}: StaffListViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [roleInput, setRoleInput] = useState('');
  const [rateInput, setRateInput] = useState('');

  const filteredStaff = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return staffList;
    return staffList.filter(
      (s) =>
        s.name.toLowerCase().includes(q) || s.role.toLowerCase().includes(q)
    );
  }, [staffList, searchQuery]);

  const openAddModal = () => {
    setEditingId(null);
    setNameInput('');
    setRoleInput('');
    setRateInput('');
    setIsModalOpen(true);
  };

  const openEditModal = (staff: StaffMember) => {
    setEditingId(staff.id);
    setNameInput(staff.name);
    setRoleInput(staff.role);
    setRateInput(staff.hourlyRate.toFixed(2));
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    const trimmedRole = roleInput.trim();
    const parsedRate = parseFloat(rateInput);
    if (!trimmedName || !trimmedRole || Number.isNaN(parsedRate) || parsedRate <= 0) {
      return;
    }

    if (editingId) {
      onUpdateStaff(editingId, {
        name: trimmedName,
        role: trimmedRole,
        hourlyRate: Math.round(parsedRate * 100) / 100,
      });
    } else {
      onAddStaff({
        name: trimmedName,
        role: trimmedRole,
        hourlyRate: Math.round(parsedRate * 100) / 100,
      });
    }
    closeModal();
  };

  const handleDelete = () => {
    if (!editingId) return;
    onDeleteStaff(editingId);
    closeModal();
  };

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="min-w-0">
          <h1 className="font-display text-[22px] sm:text-[24px] leading-[30px] sm:leading-[32px] font-semibold tracking-[-0.01em] text-[#191c1e]">
            {t.staffPageTitle}
          </h1>
          <p className="text-[13px] sm:text-[14px] leading-[20px] text-[#434655] mt-1">
            {t.staffPageSub}
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#2563eb] hover:bg-[#004ac6] text-white text-[14px] leading-[20px] font-medium px-4 py-2.5 rounded-lg transition-colors duration-150 card-shadow whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" aria-hidden="true" />
          <span>{t.staffAddBtn.replace(/^\+\s*/, '')}</span>
        </button>
      </div>

      {/* Staff List / Table Card */}
      <section className="bg-white rounded-xl border border-[#c3c6d7]/60 card-shadow overflow-hidden">
        {/* Table Toolbar */}
        <div className="px-4 sm:px-6 py-4 border-b border-[#c3c6d7]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
          <div className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 text-[#434655] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#c3c6d7] bg-white text-[#191c1e] text-[14px] leading-[20px] placeholder:text-[#434655]/70 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/30 focus:border-[#2563eb] transition-colors duration-150"
            />
          </div>

          <div className="text-[12px] leading-[16px] font-medium text-[#434655]">
            {t.staffTotalCount}{' '}
            <span className="font-semibold text-[#191c1e] tabular-nums">
              {filteredStaff.length}
            </span>
          </div>
        </div>

        {/* Mobile Card List (Zero Horizontal Scroll) */}
        <div className="md:hidden divide-y divide-[#c3c6d7]/50">
          {filteredStaff.length === 0 ? (
            <div className="py-10 px-4 text-center text-[#434655] text-[14px] leading-[20px]">
              {t.staffNoResults}
            </div>
          ) : (
            filteredStaff.map((staff) => (
              <div
                key={staff.id}
                className="px-4 py-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-full bg-[#dbe1ff] text-[#003ea8] flex items-center justify-center text-[12px] leading-[16px] font-semibold shrink-0">
                    {getInitials(staff.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] leading-[20px] font-semibold text-[#191c1e] break-words">
                      {staff.name}
                    </p>
                    <p className="text-[12px] leading-[18px] text-[#434655] truncate">
                      {staff.role}
                    </p>
                    <p className="text-[13px] leading-[18px] font-semibold text-[#004ac6] tabular-nums mt-0.5">
                      RM {staff.hourlyRate.toFixed(2)}
                      <span className="font-normal text-[#434655] ml-0.5">
                        {lang === 'BM' ? '/jam' : '/hr'}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openEditModal(staff)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#c3c6d7] bg-white hover:bg-[#f2f4f6] text-[#191c1e] text-[12px] leading-[16px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5 text-[#434655]" aria-hidden="true" />
                  <span>{t.staffEditBtn}</span>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#c3c6d7]/60 bg-[#f2f4f6]/60">
                <th className="py-3.5 px-6 text-[12px] leading-[16px] font-medium text-[#434655] uppercase tracking-wider">
                  {t.colStaffName}
                </th>
                <th className="py-3.5 px-6 text-[12px] leading-[16px] font-medium text-[#434655] uppercase tracking-wider">
                  {t.colRole}
                </th>
                <th className="py-3.5 px-6 text-[12px] leading-[16px] font-medium text-[#434655] uppercase tracking-wider text-right">
                  {t.staffColRate}
                </th>
                <th className="py-3.5 px-6 text-[12px] leading-[16px] font-medium text-[#434655] uppercase tracking-wider text-right">
                  {t.colAction}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c3c6d7]/50">
              {filteredStaff.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="py-12 px-6 text-center text-[#434655] text-[14px] leading-[20px]"
                  >
                    {t.staffNoResults}
                  </td>
                </tr>
              ) : (
                filteredStaff.map((staff) => (
                  <tr
                    key={staff.id}
                    className="hover:bg-[#f2f4f6]/70 transition-colors duration-150"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#dbe1ff] text-[#003ea8] flex items-center justify-center text-[12px] leading-[16px] font-semibold shrink-0">
                          {getInitials(staff.name)}
                        </div>
                        <span className="text-[16px] leading-[24px] font-semibold text-[#191c1e] whitespace-nowrap">
                          {staff.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-[14px] leading-[20px] text-[#434655] whitespace-nowrap">
                      {staff.role}
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <span className="text-[16px] leading-[24px] font-semibold text-[#191c1e] tabular-nums">
                        RM {staff.hourlyRate.toFixed(2)}
                      </span>
                      <span className="text-[12px] leading-[18px] text-[#434655] ml-1">
                        {lang === 'BM' ? '/jam' : '/hr'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEditModal(staff)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c3c6d7] bg-white hover:bg-[#f2f4f6] text-[#191c1e] text-[12px] leading-[16px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5 text-[#434655]" aria-hidden="true" />
                        <span>{t.staffEditBtn}</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Edit / Add Staff Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#191c1e]/40 backdrop-blur-[2px] p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="staff-modal-title"
        >
          <div className="bg-white rounded-xl border border-[#c3c6d7]/60 shadow-lg w-full max-w-md overflow-hidden">
            <div className="px-5 sm:px-6 py-4 border-b border-[#c3c6d7]/50 flex items-center justify-between">
              <h2
                id="staff-modal-title"
                className="font-display text-[18px] leading-[26px] font-semibold text-[#191c1e]"
              >
                {editingId ? t.modalEditTitle : t.modalAddTitle}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                aria-label={t.modalCancelBtn}
                className="text-[#434655] hover:text-[#191c1e] p-1 rounded-lg hover:bg-[#f2f4f6] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
              <div>
                <label
                  htmlFor="staffNameInput"
                  className="block text-[12px] leading-[16px] font-medium text-[#191c1e] mb-1.5"
                >
                  {t.modalNameLabel}
                </label>
                <input
                  id="staffNameInput"
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder={t.modalNamePlaceholder}
                  autoFocus
                  className="w-full h-10 px-3 rounded-lg border border-[#c3c6d7] bg-white text-[#191c1e] text-[14px] leading-[20px] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/30 focus:border-[#2563eb]"
                />
              </div>

              <div>
                <label
                  htmlFor="staffRoleInput"
                  className="block text-[12px] leading-[16px] font-medium text-[#191c1e] mb-1.5"
                >
                  {t.modalRoleLabel}
                </label>
                <input
                  id="staffRoleInput"
                  type="text"
                  required
                  value={roleInput}
                  onChange={(e) => setRoleInput(e.target.value)}
                  placeholder={t.modalRolePlaceholder}
                  className="w-full h-10 px-3 rounded-lg border border-[#c3c6d7] bg-white text-[#191c1e] text-[14px] leading-[20px] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/30 focus:border-[#2563eb]"
                />
              </div>

              <div>
                <label
                  htmlFor="staffRateInput"
                  className="block text-[12px] leading-[16px] font-medium text-[#191c1e] mb-1.5"
                >
                  {t.modalRateLabel}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[14px] leading-[20px] font-medium text-[#434655]">
                    RM
                  </span>
                  <input
                    id="staffRateInput"
                    type="number"
                    min="1"
                    step="0.50"
                    required
                    value={rateInput}
                    onChange={(e) => setRateInput(e.target.value)}
                    placeholder="15.00"
                    className="w-full h-10 pl-11 pr-14 rounded-lg border border-[#c3c6d7] bg-white text-[#191c1e] text-[14px] leading-[20px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2563eb]/30 focus:border-[#2563eb]"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] leading-[18px] text-[#434655]">
                    {t.formPerHour}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                {editingId && staffList.length > 1 ? (
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[#ba1a1a] hover:bg-[#ffdad6]/50 text-[13px] font-medium transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>{t.modalDeleteBtn}</span>
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2.5 ml-auto">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 rounded-lg border border-[#c3c6d7] bg-white text-[#191c1e] text-[14px] leading-[20px] font-medium hover:bg-[#f2f4f6] transition-colors cursor-pointer"
                  >
                    {t.modalCancelBtn}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white text-[14px] leading-[20px] font-medium transition-colors cursor-pointer"
                  >
                    {t.modalSaveBtn}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

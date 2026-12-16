import React, { useState, useMemo } from 'react';
import { CdeDocument, CdeFolder } from '../types';
import { CDE_FOLDERS } from '../data/mockData';
import { faDigits } from '../data/kishSchedule';

/** Recursively collect a folder and all descendant folder IDs. */
const collectFolderIds = (folder: CdeFolder): string[] => {
  let ids = [folder.id];
  (folder.children ?? []).forEach((child) => {
    ids = ids.concat(collectFolderIds(child));
  });
  return ids;
};

/** Filter the folder tree by a search query while keeping matching branches visible. */
const filterFolderTree = (folders: CdeFolder[], query: string): CdeFolder[] => {
  const q = query.trim().toLowerCase();
  if (!q) return folders;
  const matches = (f: CdeFolder) =>
    `${f.name} ${f.path} ${f.badge ?? ''} ${f.id}`.toLowerCase().includes(q);
  const walk = (list: CdeFolder[]): CdeFolder[] => {
    const out: CdeFolder[] = [];
    list.forEach((folder) => {
      if (matches(folder)) {
        out.push(folder);
        return;
      }
      const kids = folder.children ? walk(folder.children) : [];
      if (kids.length > 0) out.push({ ...folder, children: kids });
    });
    return out;
  };
  return walk(folders);
};

interface FolderTreeNodeProps {
  folder: CdeFolder;
  depth: number;
  selectedFolderId: string;
  expandedFolders: Record<string, boolean>;
  onSelect: (id: string) => void;
  onToggle: (id: string) => void;
  docCounts: Record<string, number>;
  forceExpanded?: boolean;
}

const FolderTreeNode: React.FC<FolderTreeNodeProps> = ({
  folder,
  depth,
  selectedFolderId,
  expandedFolders,
  onSelect,
  onToggle,
  docCounts,
  forceExpanded = false,
}) => {
  const children = folder.children ?? [];
  const hasChildren = children.length > 0;
  const isExpanded = forceExpanded || !!expandedFolders[folder.id];
  const isSelected = selectedFolderId === folder.id;
  const count = docCounts[folder.id] ?? folder.filesCount ?? 0;

  return (
    <div>
      <div
        onClick={() => onSelect(folder.id)}
        className={`flex items-center justify-between gap-2 py-1.5 rounded-lg transition-colors cursor-pointer ${
          isSelected
            ? 'bg-[#00716B]/10 text-[#00716B] font-bold border border-[#00716B]/25'
            : 'hover:bg-slate-50 text-slate-700 border border-transparent'
        }`}
        style={{ paddingRight: 8 + depth * 13, paddingLeft: 6 }}
        title={folder.path}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          {hasChildren ? (
            <span
              onClick={(e) => {
                e.stopPropagation();
                onToggle(folder.id);
              }}
              className="material-symbols-outlined text-slate-400 text-[15px] hover:text-slate-700 shrink-0"
            >
              {isExpanded ? 'expand_more' : 'chevron_left'}
            </span>
          ) : (
            <span className="w-[15px] shrink-0" />
          )}
          <span
            className={`material-symbols-outlined text-base shrink-0 ${
              depth === 0 ? 'text-amber-500' : depth === 1 ? 'text-teal-600' : 'text-slate-400'
            }`}
          >
            {hasChildren ? 'folder' : 'description'}
          </span>
          <span className={`truncate ${depth === 0 ? 'text-[11.5px] font-bold' : 'text-[11.5px]'}`}>
            {folder.name}
          </span>
        </div>
        <span
          className={`shrink-0 font-mono text-[10px] px-1.5 py-0.5 rounded ${
            isSelected ? 'bg-[#00716B] text-white' : 'bg-slate-100 text-slate-500'
          }`}
        >
          {faDigits(count)}
        </span>
      </div>
      {hasChildren && isExpanded && (
        <div className="mt-0.5 space-y-0.5">
          {children.map((child) => (
            <FolderTreeNode
              key={child.id}
              folder={child}
              depth={depth + 1}
              selectedFolderId={selectedFolderId}
              expandedFolders={expandedFolders}
              onSelect={onSelect}
              onToggle={onToggle}
              docCounts={docCounts}
              forceExpanded={forceExpanded}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface CdeFilesViewProps {
  documents: CdeDocument[];
  onOpenDocumentDossier: (docId: string) => void;
  onOpenUpload: () => void;
  onTriggerToast: (title: string, desc: string, type?: 'success' | 'error' | 'info') => void;
  onOpenExcelIpc?: (doc?: CdeDocument) => void;
  /** Folder pre-selected when the view mounts (e.g. deep-linked from dashboard cards) */
  initialFolderId?: string;
}

export const CdeFilesView: React.FC<CdeFilesViewProps> = ({
  documents,
  onOpenDocumentDossier,
  onOpenUpload,
  onTriggerToast,
  onOpenExcelIpc,
  initialFolderId
}) => {
  // Currently active folder ID in the tree (Default: XON-0000-XXX-PHASE 1 as requested)
  const [selectedFolderId, setSelectedFolderId] = useState<string>(initialFolderId || 'f-pmo');
  const [folderSearch, setFolderSearch] = useState('');
  const [formatFilter, setFormatFilter] = useState<string>('all');
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'f-pmo': true,
    'f-pmo-corr': true,
    'f-pmo-plan': true,
    'f-corr-export': false,
    'f-corr-import': false,
  });

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => ({ ...prev, [folderId]: !prev[folderId] }));
  };

  // Auto-expand ancestors of the pre-selected folder so it is visible in the tree
  React.useEffect(() => {
    const info = findFolderInfo(CDE_FOLDERS, selectedFolderId);
    if (info && info.ancestors.length > 0) {
      setExpandedFolders((prev) => {
        const next = { ...prev };
        info.ancestors.forEach((a) => { next[a.id] = true; });
        return next;
      });
    }
  }, [selectedFolderId]);

  // Helper: Find folder and its ancestors recursively
  const findFolderInfo = (
    folders: CdeFolder[],
    targetId: string,
    ancestors: CdeFolder[] = []
  ): { target: CdeFolder; ancestors: CdeFolder[] } | null => {
    for (const f of folders) {
      if (f.id === targetId) {
        return { target: f, ancestors };
      }
      if (f.children && f.children.length > 0) {
        const found = findFolderInfo(f.children, targetId, [...ancestors, f]);
        if (found) return found;
      }
    }
    return null;
  };

  const folderInfo = useMemo(() => {
    return findFolderInfo(CDE_FOLDERS, selectedFolderId) || {
      target: CDE_FOLDERS[0],
      ancestors: []
    };
  }, [selectedFolderId]);

  const currentFolder = folderInfo.target;
  const parentFolder = folderInfo.ancestors.length > 0 ? folderInfo.ancestors[folderInfo.ancestors.length - 1] : null;
  const subFolders = currentFolder.children || [];

  const currentBranchFolderIds = useMemo(() => {
    return new Set(collectFolderIds(currentFolder));
  }, [currentFolder]);

  // Number of documents in each folder branch, computed live from the documents list
  const docCounts = useMemo(() => {
    const map: Record<string, number> = {};
    const countBranch = (folder: CdeFolder): number => {
      const ids = new Set(collectFolderIds(folder));
      const total = documents.filter((d) => {
        if (d.folderId) return ids.has(d.folderId);
        return Boolean(d.folderPath && (d.folderPath.includes(folder.path) || d.folderPath.includes(folder.name)));
      }).length;
      map[folder.id] = total;
      (folder.children ?? []).forEach((child) => countBranch(child));
      return total;
    };
    CDE_FOLDERS.forEach((folder) => countBranch(folder));
    return map;
  }, [documents]);

  const filteredTree = useMemo(() => filterFolderTree(CDE_FOLDERS, folderSearch), [folderSearch]);

  // Filter documents dynamically according to the selected folder and format
  const filteredDocs = useMemo(() => {
    return documents.filter((d) => {
      // 1. Folder match: direct match or child in this branch or path match
      const matchFolder =
        (d.folderId && currentBranchFolderIds.has(d.folderId)) ||
        (d.folderPath && (d.folderPath.includes(currentFolder.name) || d.folderPath.includes(currentFolder.path)));

      if (!matchFolder) return false;

      // 2. Format filter
      if (formatFilter !== 'all' && d.format !== formatFilter) return false;

      return true;
    });
  }, [documents, currentFolder, currentBranchFolderIds, formatFilter]);

  // Handle clicking a folder anywhere (in tree or in subfolder card)
  const handleSelectFolder = (folderId: string) => {
    setSelectedFolderId(folderId);
    setFormatFilter('all');
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8" dir="rtl">
      {/* Top Banner & Interactive Breadcrumbs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500">
          <span className="material-symbols-outlined text-[#00716B] text-lg">folder_open</span>
          <span className="font-bold text-slate-800">پایگاه داده CDE</span>
          <span>/</span>
          <span className="text-slate-600">مخزن مرکزی باران Xone</span>
          {folderInfo.ancestors.map((anc) => (
            <React.Fragment key={anc.id}>
              <span>/</span>
              <button
                onClick={() => handleSelectFolder(anc.id)}
                className="hover:text-[#00716B] hover:underline font-mono text-slate-700 cursor-pointer"
              >
                {anc.name}
              </button>
            </React.Fragment>
          ))}
          <span>/</span>
          <span className="font-bold text-[#00716B] bg-teal-50 px-2 py-0.5 rounded-lg border border-teal-200 font-mono">
            {currentFolder.name}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            مخزن زنده و متصل به سرور مرکزی CDE-BIM
          </span>
          <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
            ISO 19650-2:2018
          </span>
        </div>
      </div>

      {/* Main 2-Column CDE Layout: WBS Tree (Right) + Folder Contents & Files (Left) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* =========================================================
            RIGHT COLUMN: WBS FOLDER TREE (4 Cols)
            ========================================================= */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col gap-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#00716B] text-xl">account_tree</span>
              <h2 className="text-sm font-bold text-slate-900">ساختار درختی مخزن اسناد CDE</h2>
            </div>
            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-mono">
              ISO WBS
            </span>
          </div>

          {/* Folder Search */}
          <div className="relative">
            <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-slate-400 text-sm">
              filter_alt
            </span>
            <input
              type="text"
              value={folderSearch}
              onChange={(e) => setFolderSearch(e.target.value)}
              placeholder="فیلتر شاخه‌ها یا کد دیسیپلین..."
              className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pr-8 pl-3 py-1.5 text-slate-800 outline-none focus:border-[#00716B]"
            />
          </div>

          {/* Folder Hierarchy Tree (data-driven from CDE_FOLDERS) */}
          <div className="space-y-1 text-xs max-h-[640px] overflow-y-auto pr-1 pl-1">
            {filteredTree.length > 0 ? (
              filteredTree.map((folder) => (
                <FolderTreeNode
                  key={folder.id}
                  folder={folder}
                  depth={0}
                  selectedFolderId={selectedFolderId}
                  expandedFolders={expandedFolders}
                  onSelect={handleSelectFolder}
                  onToggle={toggleFolder}
                  docCounts={docCounts}
                  forceExpanded={folderSearch.trim().length > 0}
                />
              ))
            ) : (
              <div className="p-3 text-center text-slate-500">شاخه‌ای با این عبارت یافت نشد.</div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
            <span>پروژه فعال CDE:</span>
            <span className="font-mono font-bold text-slate-700">XON-1006-BRK (باران کیش ۱)</span>
          </div>
        </div>

        {/* =========================================================
            LEFT COLUMN: FOLDER CONTENT (SUBFOLDERS + FILES TABLE)
            ========================================================= */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* =========================================================
              NEW SECTION REQUESTED BY USER:
              SUB-FOLDERS IN THE CURRENTLY SELECTED BRANCH
              ========================================================= */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#00716B] text-xl">folder_copy</span>
                <h3 className="text-sm font-bold text-slate-900">
                  پوشه‌های موجود در شاخه انتخابی ({currentFolder.name})
                </h3>
              </div>

              {parentFolder && (
                <button
                  onClick={() => handleSelectFolder(parentFolder.id)}
                  className="flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 transition-colors cursor-pointer"
                  title="بازگشت به شاخه بالاتر"
                >
                  <span className="material-symbols-outlined text-sm">arrow_upward</span>
                  <span>بازگشت به {parentFolder.name}</span>
                </button>
              )}
            </div>

            {subFolders.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {subFolders.map((sub) => (
                  <div
                    key={sub.id}
                    onClick={() => handleSelectFolder(sub.id)}
                    className="p-3 rounded-xl border border-slate-200/90 hover:border-[#00716B] hover:shadow-sm bg-slate-50/60 hover:bg-teal-50/30 transition-all cursor-pointer group flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-1 mb-2">
                      <span className="w-8 h-8 rounded-lg bg-amber-100/80 text-amber-700 group-hover:bg-[#00716B] group-hover:text-white flex items-center justify-center transition-colors">
                        <span className="material-symbols-outlined text-lg">folder</span>
                      </span>
                      <span className="material-symbols-outlined text-slate-300 group-hover:text-[#00716B] text-sm">
                        arrow_forward
                      </span>
                    </div>

                    <div>
                      <div className="font-bold text-xs text-slate-900 group-hover:text-[#00716B] transition-colors line-clamp-1">
                        {sub.name}
                      </div>
                      <div className="flex items-center justify-between mt-1 text-[11px] text-slate-500">
                        <span>{sub.badge || 'پوشه فعال'}</span>
                        <span className="font-mono text-slate-600 bg-white px-1.5 py-0.2 rounded border border-slate-200">
                          {faDigits(docCounts[sub.id] ?? sub.filesCount)} فایل
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-teal-600 text-base">check_circle</span>
                  <span>این شاخه یک پوشه انتهایی (Leaf Folder) است و مستقیماً شامل فایل‌های پروژه می‌باشد.</span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">بدون زیرشاخه</span>
              </div>
            )}
          </div>

          {/* =========================================================
              FILES TABLE SECTION (DYNAMICALLY CHANGING WITH FOLDER)
              ========================================================= */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col gap-4">
            {/* Header of Content View */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00716B]"></span>
                  <h3 className="text-base font-bold text-slate-900 leading-tight">
                    فایل‌های موجود در پوشه: {currentFolder.name}
                  </h3>
                </div>
                <span className="text-[11px] text-slate-400 font-mono mt-0.5 block" dir="ltr">
                  Path: {currentFolder.path}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onTriggerToast('دریافت یکپارچه ZIP', `بسته کامل اسناد پوشه «${currentFolder.name}» آماده بارگیری شد.`, 'success')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors shadow-2xs"
                >
                  <span className="material-symbols-outlined text-base">folder_zip</span>
                  <span>دریافت یکپارچه (ZIP)</span>
                </button>
                <button
                  onClick={onOpenUpload}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-xl bg-[#00716B] hover:bg-[#005e59] text-white shadow-xs transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">cloud_upload</span>
                  <span>بارگذاری در این پوشه</span>
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-slate-400 text-[11px]">فیلتر فرمت:</span>
                <button
                  onClick={() => setFormatFilter('all')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                    formatFilter === 'all' ? 'bg-[#00716B] text-white shadow-2xs' : 'bg-white text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  همه ({filteredDocs.length})
                </button>
                <button
                  onClick={() => setFormatFilter('RVT')}
                  className={`px-2 py-1 rounded-lg font-mono font-bold transition-all ${
                    formatFilter === 'RVT' ? 'bg-[#00716B] text-white shadow-2xs' : 'bg-white text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  RVT
                </button>
                <button
                  onClick={() => setFormatFilter('IFC')}
                  className={`px-2 py-1 rounded-lg font-mono font-bold transition-all ${
                    formatFilter === 'IFC' ? 'bg-[#00716B] text-white shadow-2xs' : 'bg-white text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  IFC
                </button>
                <button
                  onClick={() => setFormatFilter('DWG')}
                  className={`px-2 py-1 rounded-lg font-mono font-bold transition-all ${
                    formatFilter === 'DWG' ? 'bg-[#00716B] text-white shadow-2xs' : 'bg-white text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  DWG
                </button>
                <button
                  onClick={() => setFormatFilter('XLSX')}
                  className={`px-2 py-1 rounded-lg font-mono font-bold transition-all ${
                    formatFilter === 'XLSX' ? 'bg-emerald-700 text-white shadow-2xs' : 'bg-white text-emerald-800 hover:bg-emerald-50'
                  }`}
                >
                  XLSX (اکسل)
                </button>
                <button
                  onClick={() => setFormatFilter('PDF')}
                  className={`px-2 py-1 rounded-lg font-mono font-bold transition-all ${
                    formatFilter === 'PDF' ? 'bg-[#00716B] text-white shadow-2xs' : 'bg-white text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  PDF
                </button>
                <button
                  onClick={() => setFormatFilter('MPP')}
                  className={`px-2 py-1 rounded-lg font-mono font-bold transition-all ${
                    formatFilter === 'MPP' ? 'bg-slate-800 text-white shadow-2xs' : 'bg-white text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  MPP
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-500 font-mono text-[11px]">
                  محتوای متغیر بر اساس پوشه
                </span>
              </div>
            </div>

            {/* Document Table (or Empty State) */}
            {filteredDocs.length > 0 ? (
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-xs text-right border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                      <th className="py-2.5 px-3 w-16 text-center">نوع</th>
                      <th className="py-2.5 px-3">عنوان و کد مدرک (ISO 19650)</th>
                      <th className="py-2.5 px-3 text-center">ویرایش</th>
                      <th className="py-2.5 px-3">طراح / پیمانکار</th>
                      <th className="py-2.5 px-3 text-center">وضعیت</th>
                      <th className="py-2.5 px-3 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredDocs.map((doc) => (
                      <tr
                        key={doc.id}
                        onClick={() => {
                          if (doc.format === 'XLSX' && onOpenExcelIpc) {
                            onOpenExcelIpc(doc);
                          } else {
                            onOpenDocumentDossier(doc.id);
                          }
                        }}
                        className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                      >
                        <td className="py-3 px-3 text-center">
                          <span
                            className={`px-2 py-0.5 rounded font-mono font-bold text-[11px] ${
                              doc.format === 'RVT'
                                ? 'bg-teal-50 text-[#00716B] border border-teal-200'
                                : doc.format === 'IFC'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : doc.format === 'DWG'
                                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                : doc.format === 'XLSX'
                                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold'
                                : doc.format === 'MPP'
                                ? 'bg-slate-800 text-white border border-slate-700'
                                : 'bg-purple-50 text-purple-700 border border-purple-200'
                            }`}
                          >
                            {doc.format}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 group-hover:text-[#00716B] transition-colors">
                              {doc.title}
                            </span>
                            <span className="font-mono text-[11px] text-slate-400 mt-0.5" dir="ltr">
                              {doc.isoCode}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-center font-mono font-bold text-slate-700">
                          {doc.revision}
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-1.5">
                            <div className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px] font-bold">
                              {doc.author.split(' ')[1]?.[0] || 'ب'}
                            </div>
                            <span className="text-slate-800">{doc.author}</span>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              doc.status === 'shared' || doc.status === 'approved'
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : doc.status === 'pending'
                                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                : 'bg-rose-50 text-rose-800 border border-rose-200'
                            }`}
                          >
                            {doc.statusLabel}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-center gap-1.5">
                            {doc.format === 'XLSX' ? (
                              <button
                                onClick={() => {
                                  if (onOpenExcelIpc) onOpenExcelIpc(doc);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-[#107C41] hover:bg-[#0c6334] text-white text-xs font-bold transition-colors flex items-center gap-1 shadow-2xs cursor-pointer"
                                title="بررسی قالب اکسل صورت وضعیت"
                              >
                                <span className="material-symbols-outlined text-sm">table_chart</span>
                                <span>بررسی اکسل</span>
                              </button>
                            ) : (
                              <button
                                onClick={() => onOpenDocumentDossier(doc.id)}
                                className="p-1 rounded-lg text-slate-400 hover:text-[#00716B] hover:bg-slate-100 transition-colors"
                                title="مشاهده شناسنامه فنی"
                              >
                                <span className="material-symbols-outlined text-base">visibility</span>
                              </button>
                            )}

                            <button
                              onClick={() => onTriggerToast('دانلود فایل مدرک', `فایل ${doc.isoCode} از مخزن دریافت شد.`, 'success')}
                              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                              title="دانلود فایل"
                            >
                              <span className="material-symbols-outlined text-base">download</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              /* EMPTY FOLDER STATE - As requested by user */
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70">
                <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-3 shadow-2xs">
                  <span className="material-symbols-outlined text-3xl">folder_off</span>
                </div>
                <h4 className="text-sm font-bold text-slate-800 mb-1">
                  پوشه «{currentFolder.name}» در حال حاضر خالی است
                </h4>
                <p className="text-xs text-slate-500 max-w-md mb-4 leading-relaxed">
                  هیچ سندی در این شاخه بارگذاری نشده است. شما می‌توانید اولین نسخه از فایل‌های طراحی یا اجرایی این بخش را بارگذاری فرمایید.
                </p>
                <button
                  onClick={onOpenUpload}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00716B] hover:bg-[#005e59] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">cloud_upload</span>
                  <span>بارگذاری مدرک در این پوشه</span>
                </button>
              </div>
            )}

            {/* Table Footer */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>نمایش {filteredDocs.length} مدرک در شاخه «{currentFolder.name}»</span>
              <div className="flex items-center gap-1">
                <span className="text-[11px] text-slate-400">حجم کل پوشه: {currentFolder.size || 'متغیر'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

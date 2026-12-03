import React, { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Lock,
  CheckCircle,
  Clock,
  XCircle,
  UserCheck,
} from 'lucide-react';
import { Applicant, ApplicantStatus } from '../types';

interface CandidatesDirectorySectionProps {
  applicants: Applicant[];
}

export const CandidatesDirectorySection: React.FC<CandidatesDirectorySectionProps> = ({
  applicants,
}) => {
  const [filter, setFilter] = useState<'all' | ApplicantStatus>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const filteredApplicants = useMemo(() => {
    if (filter === 'all') return applicants;
    return applicants.filter((a) => a.status === filter);
  }, [applicants, filter]);

  const totalPages = Math.max(1, Math.ceil(filteredApplicants.length / itemsPerPage));

  React.useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const currentApplicants = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredApplicants.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredApplicants, currentPage, itemsPerPage]);

  const counts = useMemo(() => {
    return {
      all: applicants.length,
      pending: applicants.filter((a) => a.status === 'pending').length,
      approved: applicants.filter((a) => a.status === 'approved').length,
      rejected: applicants.filter((a) => a.status === 'rejected').length,
    };
  }, [applicants]);

  const getStatusBadge = (status: ApplicantStatus) => {
    switch (status) {
      case 'approved':
        return (
          <span className="inline-flex items-center space-x-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
            <CheckCircle className="h-3 w-3" />
            <span>Approved</span>
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center space-x-1 rounded-full bg-amber-500/20 border border-amber-500/40 px-2.5 py-0.5 text-xs font-bold text-amber-400">
            <Clock className="h-3 w-3" />
            <span>Pending</span>
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center space-x-1 rounded-full bg-rose-500/20 border border-rose-500/40 px-2.5 py-0.5 text-xs font-bold text-rose-400">
            <XCircle className="h-3 w-3" />
            <span>Rejected</span>
          </span>
        );
    }
  };

  return (
    <section id="candidates-section" className="py-16 sm:py-20 border-t border-white/10 bg-[#0e0e12]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-2">
          <p className="text-xs font-bold uppercase tracking-widest text-neutral-400 font-mono">
            Candidate Roster
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
              International Candidates
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-neutral-400">
              Official roster of approved, pending, and rejected candidates registered by administration.
            </p>
          </div>
        </div>

        {/* Status Filter Buttons: All, Approved, Pending, Rejected */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`inline-flex items-center space-x-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all ${
              filter === 'all'
                ? 'bg-[#F40009] text-white shadow-lg shadow-[#F40009]/30'
                : 'border border-white/10 bg-[#18181e] text-neutral-300 hover:border-white/20 hover:text-white'
            }`}
            id="filter-all-btn"
          >
            <span>All Applicants</span>
            <span className={`rounded-full px-2 py-0.5 text-xs ${filter === 'all' ? 'bg-black/30' : 'bg-white/10'}`}>
              {counts.all}
            </span>
          </button>

          <button
            onClick={() => setFilter('approved')}
            className={`inline-flex items-center space-x-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all ${
              filter === 'approved'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                : 'border border-white/10 bg-[#18181e] text-neutral-300 hover:border-emerald-500/40 hover:text-emerald-300'
            }`}
            id="filter-approved-btn"
          >
            <span>Approved</span>
            <span className={`rounded-full px-2 py-0.5 text-xs ${filter === 'approved' ? 'bg-black/30' : 'bg-white/10'}`}>
              {counts.approved}
            </span>
          </button>

          <button
            onClick={() => setFilter('pending')}
            className={`inline-flex items-center space-x-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all ${
              filter === 'pending'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30 font-extrabold'
                : 'border border-white/10 bg-[#18181e] text-neutral-300 hover:border-amber-500/40 hover:text-amber-300'
            }`}
            id="filter-pending-btn"
          >
            <span>Pending</span>
            <span className={`rounded-full px-2 py-0.5 text-xs ${filter === 'pending' ? 'bg-black/30' : 'bg-white/10'}`}>
              {counts.pending}
            </span>
          </button>

          <button
            onClick={() => setFilter('rejected')}
            className={`inline-flex items-center space-x-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all ${
              filter === 'rejected'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                : 'border border-white/10 bg-[#18181e] text-neutral-300 hover:border-rose-500/40 hover:text-rose-300'
            }`}
            id="filter-rejected-btn"
          >
            <span>Rejected</span>
            <span className={`rounded-full px-2 py-0.5 text-xs ${filter === 'rejected' ? 'bg-black/30' : 'bg-white/10'}`}>
              {counts.rejected}
            </span>
          </button>
        </div>

        {/* Applicants Grid: 2 columns x 6 rows (12 per page) */}
        {currentApplicants.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/15 bg-[#141418] p-12 text-center">
            <UserCheck className="mx-auto h-12 w-12 text-neutral-500" />
            <h3 className="mt-3 text-lg font-bold text-white">No applicants found</h3>
            <p className="mt-1 text-sm text-neutral-400">
              {applicants.length === 0
                ? 'No candidates have been added yet. Register candidates from the Admin Portal to display them here.'
                : `There are currently no candidates under the "${filter}" filter.`}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentApplicants.map((applicant) => (
              <div
                key={applicant.id}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#18181f] p-4 transition-all duration-200 hover:border-white/25 flex flex-col sm:flex-row gap-4 items-center sm:items-stretch shadow-md"
              >
                {/* Applicant Picture with Name overlay */}
                <div className="relative h-44 w-full sm:w-36 shrink-0 rounded-xl overflow-hidden border border-white/10 bg-neutral-900">
                  <img
                    src={applicant.photoUrl}
                    alt={applicant.fullName}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-2.5 pt-6 text-left">
                    <span className="block text-xs font-bold text-white truncate leading-tight drop-shadow">
                      {applicant.fullName}
                    </span>
                    <span className="block text-[10px] text-[#ff6b71] font-medium truncate">
                      {applicant.nationality}
                    </span>
                  </div>
                </div>

                {/* Details Section */}
                <div className="flex-1 flex flex-col justify-between w-full py-1 text-left">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      {getStatusBadge(applicant.status)}
                      <span className="text-[10px] text-neutral-400 font-mono">
                        ID: {applicant.id.replace('coke-app-', '#')}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs text-neutral-300 mt-2">
                      <div className="flex items-center justify-between border-b border-white/5 pb-1">
                        <span className="text-neutral-400">Gender (Admin verified):</span>
                        <span className="font-semibold text-white">{applicant.gender}</span>
                      </div>

                      <div className="flex items-center justify-between border-b border-white/5 pb-1">
                        <span className="text-neutral-400">Age (Admin verified):</span>
                        <span className="font-semibold text-white">{applicant.age} yrs</span>
                      </div>

                      <div className="flex items-center justify-between border-b border-white/5 pb-1">
                        <span className="text-neutral-400">Phone Number:</span>
                        <span className="inline-flex items-center space-x-1 text-neutral-400 font-medium text-[11px]">
                          <Lock className="h-3 w-3 text-amber-400" />
                          <span className="italic">Private for all applicants</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-0.5">
                        <span className="text-neutral-400">Passport Number:</span>
                        <span className="font-mono font-bold text-neutral-200">
                          {applicant.passportNumber}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination Section */}
        {totalPages > 1 && (
          <div className="mt-10 flex flex-col lg:flex-row items-center justify-between gap-5 border-t border-white/10 pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs text-neutral-400">
              <p>
                Showing page <strong className="text-white">{currentPage}</strong> of{' '}
                <strong className="text-white">{totalPages}</strong> ({filteredApplicants.length} candidates total, 12 per page)
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className="inline-flex items-center justify-center h-8 px-2.5 rounded-lg border border-neutral-700 bg-neutral-800 text-xs font-semibold text-white transition-all hover:bg-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed"
                title="Go to First Page"
                id="btn-first-page"
              >
                <ChevronsLeft className="h-4 w-4" />
                <span className="hidden sm:inline ml-1 text-[11px]">First</span>
              </button>

              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="inline-flex items-center space-x-1 h-8 px-3 rounded-lg border border-neutral-700 bg-neutral-800 text-xs font-semibold text-white transition-all hover:bg-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed"
                id="btn-prev-page"
                title="Previous Page"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Prev</span>
              </button>

              <div className="flex items-center space-x-1">
                {(() => {
                  const pages: (number | string)[] = [];
                  if (totalPages <= 7) {
                    for (let i = 1; i <= totalPages; i++) pages.push(i);
                  } else {
                    pages.push(1);
                    if (currentPage > 3) pages.push('ellipsis-start');
                    const start = Math.max(2, currentPage - 1);
                    const end = Math.min(totalPages - 1, currentPage + 1);
                    for (let i = start; i <= end; i++) pages.push(i);
                    if (currentPage < totalPages - 2) pages.push('ellipsis-end');
                    pages.push(totalPages);
                  }

                  return pages.map((p, idx) => {
                    if (typeof p === 'string') {
                      return (
                        <span key={`ellipsis-${idx}`} className="px-1 text-xs text-neutral-500 select-none">
                          ...
                        </span>
                      );
                    }
                    return (
                      <button
                        key={p}
                        onClick={() => setCurrentPage(p)}
                        className={`h-8 min-w-[32px] px-2 rounded-lg text-xs font-bold transition-all ${
                          currentPage === p
                            ? 'bg-[#F40009] text-white shadow-md shadow-[#F40009]/30'
                            : 'bg-neutral-800/80 border border-neutral-700 text-neutral-300 hover:text-white hover:bg-neutral-700'
                        }`}
                      >
                        {p}
                      </button>
                    );
                  });
                })()}
              </div>

              <button
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="inline-flex items-center space-x-1 h-8 px-3 rounded-lg border border-neutral-700 bg-neutral-800 text-xs font-semibold text-white transition-all hover:bg-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed"
                id="btn-next-page"
                title="Next Page"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className="inline-flex items-center justify-center h-8 px-2.5 rounded-lg border border-neutral-700 bg-neutral-800 text-xs font-semibold text-white transition-all hover:bg-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed"
                title="Go to Last Page"
                id="btn-last-page"
              >
                <span className="hidden sm:inline mr-1 text-[11px]">Last</span>
                <ChevronsRight className="h-4 w-4" />
              </button>

              {totalPages > 3 && (
                <div className="hidden sm:flex items-center space-x-1.5 ml-2 pl-2 border-l border-white/10 text-xs text-neutral-400">
                  <span>Page:</span>
                  <input
                    type="number"
                    min={1}
                    max={totalPages}
                    value={currentPage}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (!isNaN(val) && val >= 1 && val <= totalPages) {
                        setCurrentPage(val);
                      }
                    }}
                    className="w-12 h-8 rounded-lg border border-neutral-700 bg-neutral-900 px-1.5 text-center text-xs font-bold text-white focus:border-[#F40009] focus:outline-none"
                    title="Jump directly to page number"
                  />
                  <span className="text-neutral-500">/ {totalPages}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

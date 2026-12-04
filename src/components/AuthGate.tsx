import React, { useState } from 'react';
import { Clock, LogOut, RefreshCw, ShieldAlert, UserCheck } from 'lucide-react';
import type { User } from 'firebase/auth';
import type { UserPrivate } from '../types';

const HERO_IMG_SRC = '/src/assets/images/hero_informatics_olympiad_1796296658534.jpg';

interface AuthGateProps {
  firebaseUser: User | null;
  profile: UserPrivate | null;
  authLoading: boolean;
  authError: string;
  onGoogleLogin: () => Promise<void>;
  onCompleteRegistration: (info: {
    fullName: string;
    className: string;
    schoolName: string;
  }) => Promise<void>;
  onRefreshStatus: () => Promise<void>;
  onLogout: () => Promise<void>;
}

export function AuthGate({
  firebaseUser,
  profile,
  authLoading,
  authError,
  onGoogleLogin,
  onCompleteRegistration,
  onRefreshStatus,
  onLogout,
}: AuthGateProps) {
  const [fullName, setFullName] = useState(firebaseUser?.displayName || '');
  const [className, setClassName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setLocalError('Vui lòng nhập họ và tên học sinh.');
      return;
    }
    if (!className.trim()) {
      setLocalError('Vui lòng nhập tên lớp (ví dụ: 8A1, 9A2).');
      return;
    }
    setLocalError('');
    setSubmitting(true);
    try {
      await onCompleteRegistration({
        fullName: fullName.trim(),
        className: className.trim(),
        schoolName: schoolName.trim() || 'Trường THCS',
      });
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Không thể gửi đăng ký.');
    } finally {
      setSubmitting(false);
    }
  };

  // Case 1: Logged in with Google, needs to fill student profile details once
  if (firebaseUser && !profile) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-8">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            HSG Tin THCS
          </span>
          <button
            type="button"
            onClick={() => void onLogout()}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0"
          >
            <LogOut className="w-4 h-4" />
            Đăng xuất
          </button>
        </header>

        <main className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl p-8">
            <p className="text-xs font-medium text-blue-700 mb-2">
              Hoàn tất hồ sơ tham gia đội tuyển
            </p>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              Đăng ký thông tin học sinh
            </h1>
            <p className="text-sm text-slate-600 mb-6">
              Email đã xác thực: <span className="font-medium text-slate-900">{firebaseUser.email}</span>.
              Sau khi gửi đăng ký, giáo viên quản trị sẽ duyệt tài khoản của bạn vào hệ thống.
            </p>

            {(localError || authError) && (
              <div className="mb-5 p-3.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
                {localError || authError}
              </div>
            )}

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Họ và tên học sinh
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  maxLength={100}
                  required
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Lớp</label>
                  <input
                    type="text"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    placeholder="Ví dụ: 9A1"
                    maxLength={40}
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Trường THCS
                  </label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="Ví dụ: THCS Nghĩa Trung"
                    maxLength={120}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors"
              >
                <UserCheck className="w-4 h-4" />
                {submitting ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu tham gia lớp'}
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  // Case 2: Logged in and registered, but pending admin approval or rejected
  if (firebaseUser && profile && profile.role !== 'admin' && profile.status !== 'approved') {
    const isRejected = profile.status === 'rejected';
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-8">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            HSG Tin THCS
          </span>
          <button
            type="button"
            onClick={() => void onLogout()}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0"
          >
            <LogOut className="w-4 h-4" />
            Đăng xuất
          </button>
        </header>

        <main className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl p-8">
            <div className="flex items-center gap-3 mb-4">
              {isRejected ? (
                <ShieldAlert className="w-6 h-6 text-red-600 shrink-0" />
              ) : (
                <Clock className="w-6 h-6 text-amber-600 shrink-0" />
              )}
              <h1 className="text-xl font-bold text-slate-900">
                {isRejected
                  ? 'Yêu cầu tham gia chưa được chấp thuận'
                  : 'Tài khoản đang chờ Admin phê duyệt'}
              </h1>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {isRejected
                ? 'Giáo viên quản trị đã từ chối yêu cầu tham gia của tài khoản này. Vui lòng liên hệ trực tiếp với giáo viên phụ trách đội tuyển Tin học để được hỗ trợ.'
                : 'Hồ sơ của bạn đã được ghi nhận vào danh sách chờ duyệt. Ngay khi giáo viên quản trị xác nhận, bạn sẽ vào được lộ trình bài tập, kho đề thi và phòng chấm tự động.'}
            </p>

            <div className="border-t border-b border-slate-200 py-4 mb-6 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Học sinh</span>
                <span className="font-medium text-slate-900">{profile.fullName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Lớp · Trường</span>
                <span className="font-medium text-slate-900">
                  {profile.className} · {profile.schoolName}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Email đăng ký</span>
                <span className="font-mono text-xs text-slate-700">{profile.email}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Trạng thái</span>
                <span
                  className={`font-medium ${
                    isRejected ? 'text-red-700' : 'text-amber-700'
                  }`}
                >
                  {isRejected ? 'Đã từ chối' : 'Đang chờ duyệt'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => void onRefreshStatus()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4" />
                Kiểm tra lại trạng thái
              </button>
              <button
                type="button"
                onClick={() => void onLogout()}
                className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
              >
                Đổi tài khoản
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Case 3: Unauthenticated Landing & Login Screen (2-column balanced desktop split)
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 px-6 lg:px-10 py-4 flex items-center justify-between gap-8">
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
          HSG Tin THCS
        </span>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <span className="whitespace-nowrap shrink-0">Lộ trình Cơ bản – Nâng cao</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">Python 3 & C++ 17</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">Tích hợp chuẩn Themis</span>
        </nav>
        <button
          type="button"
          onClick={() => void onGoogleLogin()}
          disabled={authLoading}
          className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          {authLoading ? 'Đang kết nối...' : 'Đăng nhập bằng Mail'}
        </button>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 lg:px-10 py-12 lg:py-16 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-blue-700 mb-3">
                Bồi dưỡng Học sinh giỏi Tin học THCS · Python & C++
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-5">
                Luyện thi thuật toán và chấm bài tự động chuẩn Themis
              </h1>
              <p className="text-base text-slate-600 leading-relaxed mb-8 max-w-xl">
                Hệ thống học tập dành riêng cho đội tuyển Tin học THCS. Học sinh đăng nhập bằng
                email, luyện tập theo chuyên đề từ cơ bản đến nâng cao, nộp trực tiếp tệp{' '}
                <code className="font-mono text-sm text-slate-800">.py</code> hoặc{' '}
                <code className="font-mono text-sm text-slate-800">.cpp</code> và chỉ mở khóa lời
                giải mẫu tối ưu sau khi đã tự nộp bài.
              </p>

              {authError && (
                <div className="mb-6 p-3.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
                  {authError}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={() => void onGoogleLogin()}
                  disabled={authLoading}
                  className="inline-flex items-center justify-center gap-3 px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M21.35 11.1h-9.18v2.92h5.27c-.23 1.38-1.58 4.05-5.27 4.05-3.17 0-5.76-2.63-5.76-5.87s2.59-5.87 5.76-5.87c1.81 0 3.02.77 3.71 1.43l2.53-2.45C16.79 3.77 14.69 2.8 12.17 2.8 6.97 2.8 2.75 7.02 2.75 12.2s4.22 9.4 9.42 9.4c5.43 0 9.04-3.82 9.04-9.2 0-.62-.07-1.09-.16-1.3z"
                    />
                  </svg>
                  {authLoading ? 'Đang mở cửa sổ Google...' : 'Đăng nhập bằng Google Mail'}
                </button>
                <span className="text-xs text-slate-500">
                  Học sinh mới cần Admin duyệt tài khoản trước khi vào lớp
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
              <div>
                <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  Python · C++17
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Biên dịch thật trên máy chủ, hỗ trợ đọc tệp chuẩn Themis .INP / .OUT
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  Kho đề Word & Web
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Tự động tách đề từ file .docx, sinh bộ test chính xác và code mẫu ngắn gọn
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  Xếp hạng chi tiết
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Theo dõi tiến độ và thứ hạng theo từng chuyên đề học hoặc từng đề thi
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              {!imgFailed ? (
                <img
                  src={HERO_IMG_SRC}
                  alt="Minh họa sơ đồ thuật toán và góc học tập ôn thi Tin học THCS"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover min-h-[340px]"
                />
              ) : (
                <div className="w-full h-full min-h-[340px] bg-slate-100 flex items-center justify-center p-8 text-center">
                  <p className="font-display text-lg font-semibold text-slate-700">
                    Hệ thống Ôn luyện & Chấm bài HSG Tin học THCS
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

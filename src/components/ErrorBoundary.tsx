import React from 'react';
import { COMPANY_INFO } from '../data/catalogData';
import { CarHubLogo } from './CarHubLogo';

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0A0B0D] text-[#F2EDE2] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#1C1D22] border border-[#4A4C52] rounded-lg p-6 text-center space-y-4">
            <div className="flex justify-center">
              <CarHubLogo size="md" />
            </div>
            <h1 className="font-manga text-lg text-[#FDF6EA]">Авторазбор CarHub54 • Новосибирск</h1>
            <p className="text-sm font-semibold text-[#C9C3B9]">
              г. Новосибирск, {COMPANY_INFO.address} • {COMPANY_INFO.hours} (по предварительному звонку)
            </p>
            <div className="flex flex-col gap-3 pt-2">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="manga-btn py-3 px-4 rounded-md bg-[#FF9400] text-[#0A0B0D] font-black text-sm"
              >
                Позвонить: {COMPANY_INFO.phoneDisplay}
              </a>
              <a
                href={COMPANY_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="manga-btn-outline py-3 px-4 rounded-md bg-[#1D1E23] text-[#FDF6EA] font-black text-sm"
              >
                Telegram {COMPANY_INFO.telegramHandle}
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

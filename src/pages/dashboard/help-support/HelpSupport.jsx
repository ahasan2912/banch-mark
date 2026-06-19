import { Search, X } from 'lucide-react';
import React, { useState } from 'react';
import TitleSection from '../components/TitleSection';
import SupportTable from './components/SupportTable';

const SUPPORT_STATUS_FILTERS = [
    { label: 'All', value: 'ALL' },
    { label: 'Open', value: 'OPEN' },
    { label: 'Pending', value: 'PENDING' },
    { label: 'Resolved', value: 'RESOLVED' },
];

const HelpSupport = () => {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('ALL');
    const [currentPage, setCurrentPage] = useState(1);
    
    return (
        <div>
            <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
                <TitleSection
                    title="Help & Support"
                    description="Manage customer inquiries, support, and issue resolution efficiently."
                />

                <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                    <div className="flex rounded-md border border-[#4473BA] bg-[#162238] p-1">
                        {SUPPORT_STATUS_FILTERS.map((filter) => (
                            <button
                                key={filter.value}
                                type="button"
                                onClick={() => {
                                    setStatus(filter.value);
                                    setCurrentPage(1);
                                }}
                                className={`rounded px-3 py-2 text-sm font-semibold transition-colors ${
                                    status === filter.value
                                        ? 'bg-[#1C4480] text-white'
                                        : 'text-[#90B5EE] hover:bg-[#1e293b]'
                                }`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full sm:w-80">
                        <Search
                            size={20}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                        />

                        <input
                            type="text"
                            value={search}
                            placeholder="Search message"
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setCurrentPage(1);
                            }}
                            className="w-full rounded-md border border-[#4473BA] bg-transparent py-2.5 pl-10 pr-10 text-[#90B5EE] outline-none placeholder:text-[#64748B]"
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch('');
                                    setCurrentPage(1);
                                }}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] transition-colors hover:text-white"
                            >
                                <X size={18} />
                            </button>
                        )}
                    </div>
                </div>
            </div>
            <div className='my-8 '>
                <SupportTable
                    search={search}
                    status={status}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                />
            </div>
        </div>
    );
};

export default HelpSupport;

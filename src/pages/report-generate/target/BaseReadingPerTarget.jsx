import React from 'react';
import { useSelector } from 'react-redux';

const BaseReadingPerTarget = () => {
    const { target } = useSelector((state => state?.target));
    const { E, N, Z } = target?.baseReading || {};
    return (
        <div className="pt-5 text-slate-300 w-full">
            <div className="max-w-7xl mx-auto">
                <div className="overflow-x-auto rounded-lg border-4 border-[#E9F6FF] shadow-2xl">
                    <table className="w-full text-left border-collapse overflow-x-auto">
                        <thead className="bg-[#1e2f56] text-sm tracking-wider text-slate-300">
                            <tr className="bg-[#162444] text-slate-400">
                                <th className="px-4 py-2 font-normal">Target</th>
                                <th className="px-4 py-2 border-l border-slate-500">E</th>
                                <th className="px-4 py-2 border-l border-slate-700">N</th>
                                <th className="px-4 py-2 border-l border-slate-700">Z</th>
                            </tr>
                        </thead>
                        <tbody className="bg-[#eef8ff] text-slate-800 text-base">
                            <tr className="border-b border-blue-100 hover:bg-blue-50 transition relative">
                                <td className="px-4 py-3 text-base whitespace-nowrap">{target?.name || 'T1'}</td>
                                <td className="px-4 py-3 text-base border-l border-blue-100">
                                    {Number.isFinite(Number(E)) ? Number(E).toFixed(3) : "0.000"}
                                </td>

                                <td className="px-4 py-3 text-base border-l border-blue-100">
                                    {Number.isFinite(Number(N)) ? Number(N).toFixed(3) : "0.000"}
                                </td>

                                <td className="px-4 py-3 text-base border-l border-blue-100">
                                    {Number.isFinite(Number(Z)) ? Number(Z).toFixed(3) : "0.000"}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default BaseReadingPerTarget;


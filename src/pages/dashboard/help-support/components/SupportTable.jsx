import React from 'react';

const SupportTable = () => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-y-2">
                <thead>
                    <tr className="text-slate-400 text-sm uppercase tracking-wider">
                        <th className="px-6 py-4 font-semibold text-white">User</th>
                        <th className="px-6 py-4 font-medium text-white">Message</th>
                        <th className="px-6 py-4 font-medium text-white">Date</th>
                        <th className="px-6 py-4 font-medium text-white text-center">Status</th>
                        <th className="px-6 py-4 font-medium text-white text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="bg-[#1e293b]/50 hover:bg-[#1e293b] transition-colors">
                        <td className="px-6 py-3 text-sm rounded-l-lg text-white">
                            USER
                        </td>
                        <td className="px-6 py-3 text-sm text-white">
                            MESSAGE
                        </td>
                        <td className="px-6 py-3 text-sm text-white">
                            DATE
                        </td>
                        <td className="px-6 py-3 text-sm text-center text-white">
                            STATUS
                        </td>
                        <td className="px-6 py-3 text-sm text-right text-white">ACTION</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default SupportTable;
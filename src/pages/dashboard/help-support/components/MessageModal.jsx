import { Mail, MessageSquare, X } from 'lucide-react';
import React from 'react';
import MessageShowSkeleton from '../../../../components/laoding-skeleton/MessageShowSkeleton ';

const MessageModal = ({ isOpen, onClose, message, isLoading }) => {
    if (!isOpen) return null;

    if (isLoading) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
                <MessageShowSkeleton />
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-slate-700 bg-[#1e293b] shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-700 p-4">
                    <h2 className="text-lg font-semibold text-white">Support Message</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 transition-colors hover:text-white"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-5 p-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                            <Mail size={17} className="text-[#90B5EE]" />
                            Email
                        </div>
                        <div className="rounded-md border border-blue-400/30 bg-[#243146] p-3 text-sm text-white">
                            {message?.email || 'No email found'}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                            <MessageSquare size={17} className="text-[#90B5EE]" />
                            Message
                        </div>
                        <div className="min-h-32 whitespace-pre-wrap rounded-md border border-blue-400/30 bg-[#243146] p-3 text-sm leading-6 text-white">
                            {isLoading ? 'Loading message...' : message?.message || 'No message found'}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MessageModal;

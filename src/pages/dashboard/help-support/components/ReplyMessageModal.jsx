import { Mail, MessageSquareReply, X } from 'lucide-react';
import React, { useState } from 'react';

const ReplyMessageModal = ({ isOpen, onClose, message, onSubmit, isLoading }) => {
    const [repliedMessage, setRepliedMessage] = useState('');
    
    if (!isOpen) return null;

    const handleClose = () => {
        setRepliedMessage('');
        onClose();
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit(repliedMessage);
        setRepliedMessage('');
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="relative w-full max-w-lg overflow-hidden rounded-lg border border-[#4473BA]/50 bg-[#1e293b] shadow-2xl">
                <button
                    type="button"
                    onClick={handleClose}
                    className="absolute right-4 top-4 rounded-md p-1.5 text-slate-400 transition-colors hover:bg-[#243146] hover:text-white"
                    aria-label="Close reply modal"
                >
                    <X size={19} />
                </button>

                <div className="border-b border-slate-700 p-5 pr-14">
                    <h2 className="text-lg font-semibold text-white">Reply Message</h2>
                    <p className="mt-1 text-sm text-slate-400">Write a response to this support request.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 p-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                            <Mail size={17} className="text-[#90B5EE]" />
                            To
                        </div>
                        <div className="rounded-md border border-blue-400/30 bg-[#243146] p-3 text-sm text-white">
                            {message?.email || 'No email found'}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                            <MessageSquareReply size={17} className="text-[#90B5EE]" />
                            Reply
                        </label>
                        <textarea
                            value={repliedMessage}
                            onChange={(event) => setRepliedMessage(event.target.value)}
                            rows={6}
                            required
                            placeholder="Type your reply..."
                            className="w-full resize-none rounded-md border border-blue-400/30 bg-[#243146] p-3 text-sm leading-6 text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                        />
                    </div>

                    <div className="flex gap-4 pt-2">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="flex-1 rounded-md bg-[#6b7280] py-2.5 font-medium text-white transition-all hover:bg-opacity-80 cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading || !repliedMessage.trim()}
                            className="flex-1 rounded-md bg-blue-200 py-2.5 font-semibold text-slate-900 transition-colors hover:bg-blue-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></span>
                                    Sending...
                                </span>
                            ) : (
                                "Send Reply"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ReplyMessageModal;

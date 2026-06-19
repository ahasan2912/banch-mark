import { EyeClosed, MoreVertical, X } from 'lucide-react';
import React, { useState } from 'react';
import { useAllMessagesQuery, useReplyMessageMutation, useResolvedMessageMutation, useSingleMessageQuery } from '../../../../features/contract/contractApi';
import HelpAndSupport from '../../../../components/laoding-skeleton/HelpAndSupport';
import MessageModal from './MessageModal';
import ReplyMessageModal from './ReplyMessageModal';
import { toast } from 'react-toastify';
import Pagination from './Pagination';

const getStatusClass = (status) => {
    switch (status) {
        case 'OPEN':
            return 'bg-[#10B77F]/15 text-[#10B77F] border-[#10B77F]/40';
        case 'PENDING':
            return 'bg-[#FFCC00]/15 text-[#FFCC00] border-[#FFCC00]/40';
        case 'RESOLVED':
            return 'bg-[#4473BA]/15 text-[#90B5EE] border-[#4473BA]/40';
        default:
            return 'bg-slate-500/15 text-slate-300 border-slate-500/40';
    }
};

const SupportTable = ({ search = '', status = 'ALL', currentPage, setCurrentPage }) => {
    const [messageId, setMessageId] = useState();
    const [selectedMessage, setSelectedMessage] = useState(null);
    const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
    const [repliedMessage, setRepliedMessage] = useState(null);
    const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);
    const [openMessageId, setOpenMessageId] = useState(null);
    const [resolvedMessageIds, setResolvedMessageIds] = useState([]);
    const limit = 8;
    const { data: messages, isLoading } = useAllMessagesQuery({
        page: currentPage,
        limit
    });

    const { currentData: singleMessage, isFetching: singleMsgLoading, refetch } = useSingleMessageQuery(messageId, {
        skip: !messageId,
    });
    const [replyMessage, { isLoading: replyLoading }] = useReplyMessageMutation();
    const [resolvedMessage, { isLoading: isResolving }] = useResolvedMessageMutation();

    if (isLoading) {
        return <HelpAndSupport />;
    }

    // console.log(messages?.data?.data);
    // console.log(messages?.data?.meta?.page);
    // console.log(messages?.data?.meta?.limit);

    const formatDate = (dateString) => {
        const date = new Date(dateString);

        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = String(date.getFullYear()).slice(-2);

        return `${day}-${month}-${year}`;
    };

    const modalMessage = singleMsgLoading ? null : singleMessage?.data?.data || singleMessage?.data || selectedMessage;

    const handleMessageOPen = (message) => {
        setMessageId(message?.id);
        setSelectedMessage(message);
        setIsMessageModalOpen(true);
    };

    const handleMessageClose = () => {
        setIsMessageModalOpen(false);
        setMessageId(undefined);
        setSelectedMessage(null);
        refetch();
    };

    const handleClickReply = (message) => {
        setRepliedMessage(message);
        setIsReplyModalOpen(true);
        setOpenMessageId(null);
    };

    const handleReplyClose = () => {
        setIsReplyModalOpen(false);
        setRepliedMessage(null);
    };

    const handleReplySubmit = async (replyText) => {
        try {
            await replyMessage({
                email: repliedMessage?.email,
                message: replyText
            }).unwrap();

            setTimeout(() => {
                handleReplyClose();
            }, 500);

        } catch (error) {
            toast.error(error || 'Message send Faild!');
        }
    };

    const handleClickResolved = async (message) => {
        try {
            await resolvedMessage(message?.id).unwrap();
            setResolvedMessageIds((currentIds) => [...new Set([...currentIds, message?.id])]);
            setOpenMessageId(null);
            toast.success("Message resolved");
        } catch (err) {
            toast.error("Failed to resolve message", err);
        }
    };

    const meta = messages?.data?.meta || {};
    const messagesList = messages?.data?.data || [];
    const apiCurrentPage = meta.page || currentPage;
    const totalPages = meta.totalPage || meta.totalPages || Math.ceil((meta.total || messagesList.length) / (meta.limit || limit)) || 1;
    const normalizedSearch = search.trim().toLowerCase();
    const filteredMessages = messagesList.filter((message) => {
        const currentStatus = resolvedMessageIds.includes(message?.id) ? 'RESOLVED' : message?.status;
        const searchableText = [
            message?.username,
            message?.name,
            message?.email,
            message?.message,
            currentStatus,
        ].filter(Boolean).join(' ').toLowerCase();

        const matchesStatus = status === 'ALL' || currentStatus === status;
        const matchesSearch = !normalizedSearch || searchableText.includes(normalizedSearch);

        return matchesStatus && matchesSearch;
    });

    return (
        <>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-separate border-spacing-y-2">
                    <thead>
                        <tr className="text-slate-400 text-sm uppercase tracking-wider">
                            <th className="px-6 py-4 font-semibold text-white">User</th>
                            <th className="px-6 py-4 font-medium text-white">Email</th>
                            <th className="px-6 py-4 font-medium text-white">Message</th>
                            <th className="px-6 py-4 font-medium text-white">Date</th>
                            <th className="px-6 py-4 font-medium text-white">Status</th>
                            <th className="px-6 py-4 font-medium text-white text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMessages.length > 0 ? (
                            filteredMessages.map(message => {
                                const isResolved = message?.status === 'RESOLVED' || resolvedMessageIds.includes(message?.id);
                                const currentStatus = isResolved ? 'RESOLVED' : message?.status;

                                return <tr key={message?.id} className="bg-[#1e293b]/50 hover:bg-[#1e293b] transition-colors">
                                <td className="px-6 py-4 text-sm rounded-l-lg text-[#eee8e8]">
                                    {message?.username || message?.name || 'Ahasan Habib'}
                                </td>
                                <td className="px-6 py-4 text-sm text-[#eee8e8]">
                                    {message?.email}
                                </td>
                                <td onClick={() => handleMessageOPen(message)} className="px-6 py-4 text-sm text-[#eee8e8] flex items-center gap-1 cursor-pointer">
                                    {message?.message?.slice(0, 30)}
                                    <span><EyeClosed size={18} /></span>
                                </td>
                                <td className="px-6 py-4 text-sm text-[#eee8e8]">
                                    {formatDate(message?.updatedAt)}
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getStatusClass(currentStatus)}`}>
                                        {currentStatus}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-right text-[#eee8e8] rounded-r-lg relative">
                                    <div className="flex justify-end gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setOpenMessageId((currentId) => currentId === message.id ? null : message.id)}
                                            className="rounded-md p-2 text-slate-500 hover:bg-[#162238] hover:text-white cursor-pointer"
                                        >
                                            <MoreVertical size={20} />
                                        </button>
                                    </div>

                                    {openMessageId === message.id && (
                                        <div className="absolute right-10 -top-10 z-50 w-44 overflow-hidden rounded-lg border border-[#4473BA]/70 bg-[#162238] pt-7 pb-1 text-left shadow-2xl">
                                            <button
                                                type="button"
                                                onClick={() => setOpenMessageId(null)}
                                                className="absolute right-2 top-2 rounded-md p-1 text-slate-500 transition-colors hover:bg-[#1e293b] hover:text-white"
                                                aria-label="Close action menu"
                                            >
                                                <X size={18} className='font-semibold' />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleClickReply(message)}
                                                disabled={isResolved}
                                                className="flex w-full items-center justify-between px-4 py-2.5 text-sm font-semibold text-[#CBD5E1] transition-colors hover:bg-[#1e293b] disabled:cursor-not-allowed disabled:opacity-45">
                                                <span className='font-semibold text-sm'>Reply</span>
                                                <span className={`h-2 w-2 rounded-full bg-[#10B77F]`}></span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleClickResolved(message)}
                                                disabled={isResolved || isResolving}
                                                className="flex w-full items-center justify-between px-4 py-2.5 text-sm font-semibold text-[#CBD5E1] transition-colors hover:bg-[#1e293b] disabled:cursor-not-allowed disabled:opacity-45">
                                                <span className='font-semibold text-sm'>{isResolving ? 'Resolving...' : 'Resolved'}</span>
                                                <span className={`h-2 w-2 rounded-full bg-[#4473BA]`}></span>
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>;
                            })
                        ) : (
                            <tr>
                                <td colSpan={6} className="rounded-lg bg-[#1e293b]/40 px-6 py-10 text-center text-sm text-slate-400">
                                    No support messages found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Pagination
                currentPage={apiCurrentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
            />

            <MessageModal
                isOpen={isMessageModalOpen}
                onClose={handleMessageClose}
                message={modalMessage}
                isLoading={singleMsgLoading}
            />
            <ReplyMessageModal
                isOpen={isReplyModalOpen}
                onClose={handleReplyClose}
                message={repliedMessage}
                onSubmit={handleReplySubmit}
                isLoading={replyLoading}
            />
        </>
    );
};

export default SupportTable;

import React from 'react';
import { useSelector } from 'react-redux';
import { usePaymentCreateMutation } from '../../../../features/payment/paymentApi';
import { toast } from 'react-toastify';

const SelectedProject = () => {
    const { projects } = useSelector(state => state?.project);
    console.log(projects);
    const [paymentCreate, { isLoading }] = usePaymentCreateMutation();

    const total = (projects?.length || 0) * 120;

    const handlePlaceOrder = async () => {
        const payload = {
            projectIds: projects.map((project) => project.id),
            totalAmount: total
        };

        if (total > 0) {
            const res = await paymentCreate(payload);
            if (res?.data?.success) {
                window.location.href = res?.data?.data?.stripe?.checkoutUrl;
            }
        } else {
            toast.error('You are not selected any project!');
        }
    }

    return (
        <div className="px-4 pt-3.5">
            <div className="w-full overflow-x-auto rounded-lg border-[3px] border-[#9ecbff]">
                <table className="w-full min-w-190 border-collapse text-left">
                    <thead>
                        <tr className="h-12.5 bg-[#1b365d]">
                            <th className="px-3 text-[15px] font-semibold text-[#bfd8f6]">
                                Project Name
                            </th>
                            <th className="px-3 text-[15px] font-semibold text-[#bfd8f6] text-right">
                                Cost
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            projects?.map(project => (
                                <tr
                                    key={project?.id}
                                    className="h-12.25 border-t-[3px] border-[#afd9ff] bg-[#eaf8ff]">
                                    <td className="px-3 text-base font-normal text-[#102b50]">
                                        {project?.projectName}
                                    </td>

                                    <td className="px-3 text-right text-base font-normal text-[#102b50]">
                                        $120
                                    </td>
                                </tr>
                            ))
                        }
                        <tr className="h-12.5 bg-[#1b365d]">
                            <th className="px-3 text-base font-semibold text-white">
                                Total
                            </th>
                            <th className="px-3 text-base font-semibold text-white text-right">
                                ${total}
                            </th>
                        </tr>
                    </tbody>
                </table>
            </div>

            <button
                onClick={handlePlaceOrder}
                disabled={isLoading}
                className="mt-5 px-8 py-3 rounded bg-[#497bc8] text-base font-medium text-white transition-colors hover:bg-[#5b8edc] cursor-pointer flex items-center justify-center gap-2">
                {isLoading && (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                )}
                {isLoading ? "Placing Order..." : "Place Order"}
            </button>
        </div>
    );
};

export default SelectedProject;
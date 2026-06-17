import { CheckCircle2 } from "lucide-react";

const Registration = () => {
    const passwordRequirements = [
        "Password at least 8 characters long",
    ];
    return (
        <div className="bg-[#b2d1f0] flex px-6 py-4 mt-2 rounded-lg min-h-[74vh]">
            <div className="max-w-2xl w-full text-[#1e293b]">
                <h1 className="text-4xl font-bold mb-6 text-[#1e3a8a]">Registration</h1>
                <p className="text-lg mb-6 leading-relaxed">
                    Follow these steps to <span className="font-bold text-base">Sign up</span> in the system. This guide will take you through
                    the necessary steps to create an account.
                </p>
                <div className="space-y-6">
                    <div className="flex gap-4">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">Click <span className="font-bold text-base">"Sign up"</span> for an account".</p>
                    </div>
                    <div className="flex gap-4">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <div>
                            <p className="text-lg mb-4">
                                Enter your name, email address, and create a secure password.
                                Ensure the password meets all security requirements:
                            </p>
                            <ul className="space-y-3 ml-2">
                                {passwordRequirements.map((req, index) => (
                                    <li key={index} className="flex items-center gap-3">
                                        <span className="w-2 h-2 bg-black rounded-full block"></span>
                                        <span className="text-lg">{req}</span>
                                    </li>
                                ))}
                                <li className="flex items-center gap-3">
                                    <span className="w-2 h-2 bg-black rounded-full block"></span>
                                    <span className="text-lg">Accept the <span className="font-semibold">terms and conditions</span> by checking the box.</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">Click <span className="font-bold text-base">"Add Company"</span> to provide company information.</p>
                    </div>

                    <div className="flex gap-4">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <div>
                            <p className="text-lg mb-4">
                                Enter your company name, email address, phone number, website url and locations. All field are required without website url.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 -mt-3">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">Click the <span className="font-bold text-base">"Submit"</span> button add to company information.</p>
                    </div>

                    <div className="flex gap-4">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">Click the <span className="font-bold text-base">"Sign up"</span> button to create your account.</p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Registration;
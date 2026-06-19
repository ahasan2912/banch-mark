import React from 'react';
import TitleSection from '../components/TitleSection';
import SupportTable from './components/SupportTable';

const HelpSupport = () => {
    
    return (
        <div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <TitleSection
                    title="Help & Support"
                    description="Manage customer inquiries, support, and issue resolution efficiently."
                />
            </div>
            <div className='my-8 '>
                <SupportTable />
            </div>
        </div>
    );
};

export default HelpSupport;
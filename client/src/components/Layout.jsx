import React from 'react';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen w-full flex justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white min-h-screen shadow-xl relative overflow-hidden">
                {children}
            </div>
        </div>
    );
};

export default Layout;

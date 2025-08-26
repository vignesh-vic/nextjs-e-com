import React from 'react';
import ClipLoader from 'react-spinners/ClipLoader';

const CustomLoader = ({ color = 'orange', size = 40, loading = true }) => {
    return (
        <div className="custom-loader">
            <ClipLoader color={color} size={size} loading={loading} speedMultiplier={1} />
        </div>
    );
};

export default CustomLoader;

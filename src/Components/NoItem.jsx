import React from 'react';

const NoItem = () => {
    return (
        <div>
            <div className="bg-[#FFFFFF] border-t-1 text-neutral-content">
                <div className="card-body items-center text-center text-black">
                    <h2 className="card-title">No favorites yet!</h2>
                    <p>Click the heart icon on any item to add it to your favorite.</p>
                    
                </div>
            </div>
        </div>
    );
};

export default NoItem;
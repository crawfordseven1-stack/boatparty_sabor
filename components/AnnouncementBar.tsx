
import React from 'react';

const AnnouncementBar: React.FC = () => {
    return (
        <div className="bg-gradient-to-r from-fuchsia-600 via-red-500 to-orange-400 text-white text-center p-2 text-sm font-bold animate-pulse">
            <p>Early Bird tickets are very limited — prices jump soon!</p>
        </div>
    );
};

export default AnnouncementBar;

import React, { useState } from 'react';
import h1 from "/h1.jpg"

function ZoomImage() {
    const [scale, setScale] = useState(1);

    const handleMouseEnter = () => {
        setScale(1.2); // Adjust the scale factor for zoom in
    };

    const handleMouseLeave = () => {
        setScale(1); // Reset the scale factor on mouse leave
    };

    return (
        <div>
            <div
                className="image-container"
                style={{ width: '384px', height: '250px', overflow: 'hidden' }}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                <img
                    src={h1}
                    alt="Your Image"
                    style={{ transform: `scale(${scale})`, transition: 'transform 0.3s ease ' }}
                />
            </div>
        </div>
    );
}

export default ZoomImage;

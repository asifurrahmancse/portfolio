'use client';

import React from 'react';

export const BackgroundBubbles: React.FC = () => {
  // Define coordinates and dimensions for 15 beautiful background bubbles
  const bubbleList = [
    { width: '120px', height: '120px', left: '5%', top: '15%' },
    { width: '90px', height: '90px', left: '85%', top: '10%' },
    { width: '140px', height: '140px', left: '75%', top: '45%' },
    { width: '70px', height: '70px', left: '15%', top: '55%' },
    { width: '110px', height: '110px', left: '40%', top: '75%' },
    { width: '80px', height: '80px', left: '60%', top: '25%' },
    { width: '130px', height: '130px', left: '20%', top: '80%' },
    { width: '95px', height: '95px', left: '90%', top: '85%' },
    { width: '100px', height: '100px', left: '45%', top: '5%' },
    { width: '75px', height: '75px', left: '2%', top: '40%' },
    { width: '115px', height: '115px', left: '68%', top: '90%' },
    { width: '60px', height: '60px', left: '55%', top: '60%' },
    { width: '85px', height: '85px', left: '30%', top: '35%' },
    { width: '125px', height: '125px', left: '93%', top: '30%' },
    { width: '105px', height: '105px', left: '50%', top: '95%' }
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {bubbleList.map((bubble, idx) => (
        <div
          key={idx}
          className="absolute rounded-full bg-gradient-to-r from-accent/5 to-emerald-500/5 dark:from-accent/10 dark:to-emerald-500/10 bubble border border-card-border/10 shadow-sm"
          style={{
            width: bubble.width,
            height: bubble.height,
            left: bubble.left,
            top: bubble.top
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundBubbles;

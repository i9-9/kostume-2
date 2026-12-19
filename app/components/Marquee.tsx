import React from 'react';
import Marquee from 'react-fast-marquee';

interface MarqueeProps {
  marqueeText: string;
}

const PromotionsMarquee: React.FC<MarqueeProps> = ({ marqueeText }) => {
  const repeatText = (text: string, times: number): string =>
    Array(times).fill(text).join('');

  
  const repeatedText = repeatText(marqueeText, 20);

  return (
    <Marquee
      className="w-full bg-white text-[7px] text-black h-fit uppercase pt-[4.5px] pb-[3.5px] border-b-[0.5px] border-b-black/20"
      speed={50}
      gradient={false}
      pauseOnHover={true}
    >
      {repeatedText}
    </Marquee>
  );
};

export default PromotionsMarquee;

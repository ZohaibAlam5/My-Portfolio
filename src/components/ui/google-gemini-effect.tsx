"use client";
import { cn } from "@/lib/utils";
import { motion, MotionValue } from "framer-motion";
import React from "react";

const transition = {
  duration: 1,
  ease: "linear" as const,
};

// Original paths had Y values from ~360-663 in a 0-890 viewBox.
// Shifted down by 360 so they sit in a compact 0-400 viewBox for mobile visibility.
const paths = [
  {
    d: "M0 303C145.5 303 191 306 269 287C326.5 270 339.5 261 397.5 206C439 171.5 455 169.5 490 163C509.7 159.3 521 143.7 538 144.2C553.6 144.2 562.4 154.7 584.7 162.7C592 165.4 600.2 166.2 607.4 163C624.8 155.2 641.4 136.3 657 136.7C673.4 136.7 693.5 159.6 712.9 166.8C718.7 168.9 725.2 168.4 730.9 166C751.7 157.1 764.1 137.1 782 136.7C794.8 136.5 804.1 148.9 822.5 158.5C835.1 165.2 850.2 166.8 862.8 160.1C876 153 889.7 142.7 903.5 143.7C922.7 145.2 935.3 150.6 945.8 155.7C954.2 159.8 963.1 162.8 972.2 165C996 170.6 1007.4 174.1 1034 189C1077.5 213.4 1082.5 234.5 1140 269C1206 310 1328.5 302.5 1440 302.5",
    stroke: "#FFB7C5",
  },
  {
    d: "M0 227.5C147 227.5 277 227.5 310 213.5C348 203 392.5 183.5 408 175C434 163.5 426 166.2 479 155.2C494 152.7 523 150.4 534.5 152.7C554.5 156.7 555.5 163.2 576 163.7C592 163.7 616 136.7 633 137.2C648.7 137.2 661.3 155.1 684.8 164.9C692 168 700.2 168.7 707.3 165.5C724.9 157.6 741.9 138.3 757.5 138.7C773.9 138.7 791.7 160.6 810.4 167.7C816.2 169.8 822.7 169.2 828.5 167C849.2 158.9 861.6 142.1 879.5 141.7C886.5 141.6 896.9 146 907.4 150.9C930.9 161.7 957.1 159.6 983 160.1C1020.9 160.7 1037.5 170.8 1056.5 177C1102.2 196.6 1116.5 210.7 1180.5 219.2C1257.5 229.5 1279 227 1440 228",
    stroke: "#FFDDB7",
  },
  {
    d: "M0 154C147.5 154.3 294.5 153.7 380.5 153.7C406 154.9 422.8 155.2 436.4 155.1C477.5 154.8 518.6 146.6 559.5 151.2C564 151.7 569.2 152.5 575 153.7C588 156.4 616 161.7 627.5 159.4C647.5 155.4 659 139.2 680.5 139.2C700.5 139.2 725 169.2 742 168.7C757.7 168.7 768.8 150.6 791.8 140.6C799 137.5 807.2 136.8 814.4 139.7C832.3 147.1 850.4 164.6 866 164.2C882.8 164.2 902.3 149.8 921.8 145.4C926.9 144.3 932.1 144.7 937.2 145.6C967 151.2 970.7 154.3 989.5 154.7C1006.3 155.1 1036.5 153.2 1055.5 153.2C1114.5 153.2 1090.5 153.2 1124 153.2C1177.5 153.2 1179 154.4 1241 154.4C1317.5 154.4 1274.5 152.6 1440 153.2",
    stroke: "#B1C5FF",
  },
  {
    d: "M0 78.5C150.5 78.5 261 78.3 323.5 96.5C351 104.5 387.5 124 423.5 134.5C447.4 141.5 472 143.7 487 147.7C503.8 152.2 504.5 156.8 523 158.7C547 161.2 564.8 141.2 584.5 141.2C604.5 141.2 626 169.1 643 168.6C658.7 168.6 672.1 151.6 695.8 142C703 139 711.2 138.2 718.3 141.6C735.4 149.9 751.5 170 767 169.6C783.4 169.6 801.2 147.7 819.9 140.7C825.7 138.5 832.1 139.1 838 141.2C859.2 148.8 873.1 163.4 891 163.7C907.8 164.1 923 144.2 963 146.7C1034.5 146.7 1047.5 132.7 1071 121.5C1122.5 97 1142.2 92.9 1185 86.5C1255.5 76 1294 79 1439.5 79",
    stroke: "#4FABFF",
  },
  {
    d: "M0.5 4C145.3 2.3 195 1.5 265.5 18C322 31.2 399.2 97.5 411 107.5C424.2 118.6 456.9 131.7 496.3 142.7C498.7 143.4 501.2 144.3 503.5 145.4C517.1 151.6 541.1 160.9 551.5 161.2C571.5 161.2 590 138.7 611.5 138.7C631.5 138.7 652.5 169.2 669.5 168.7C685.2 168.7 697.8 150.9 721.3 141C728.5 138 736.7 137.2 743.8 140.6C761.4 148.9 778.4 169.1 794 168.7C810.4 168.7 829.4 148.7 848.4 142.2C854.2 140.2 860.6 140.8 866.5 142.7C887 149.3 898.1 159.9 916 160.2C932.8 160.6 934.5 150.2 967.5 141.7C1011.5 131 1007.5 133.5 1029.5 120C1069.5 93.5 1072 80.4 1128.5 43.5C1180.5 9.5 1275 0.4 1439 4",
    stroke: "#076EFF",
  },
];

export const GoogleGeminiEffect = ({
  pathLengths,
  title,
  description,
  className,
}: {
  pathLengths: MotionValue[];
  title?: string;
  description?: string;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "absolute inset-0 w-full h-full flex flex-col items-center justify-center overflow-hidden",
        className
      )}
      style={{ pointerEvents: "none" }}
    >
      {title && (
        <p className="text-lg md:text-7xl font-normal pb-4 text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-100 to-neutral-300">
          {title}
        </p>
      )}
      {description && (
        <p className="text-xs md:text-xl font-normal text-center text-neutral-400 mt-4 max-w-lg mx-auto">
          {description}
        </p>
      )}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 -50 1440 400"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        style={{ pointerEvents: "none" }}
      >
        {/* Animated foreground paths */}
        {paths.map((p, i) => (
          <motion.path
            key={`fg-${i}`}
            d={p.d}
            stroke={p.stroke}
            strokeWidth="3"
            fill="none"
            initial={{ pathLength: 0 }}
            style={{ pathLength: pathLengths[i] }}
            transition={transition}
          />
        ))}

        {/* Blurred background paths */}
        {paths.map((p, i) => (
          <path
            key={`bg-${i}`}
            d={p.d}
            stroke={p.stroke}
            strokeWidth="3"
            fill="none"
            pathLength={1}
            filter="url(#blurMe)"
          />
        ))}

        <defs>
          <filter id="blurMe">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
          </filter>
        </defs>
      </svg>
    </div>
  );
};

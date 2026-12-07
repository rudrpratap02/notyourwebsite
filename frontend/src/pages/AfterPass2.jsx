
import { useEffect, useRef } from "react";

function AfterPass2() {
  const pathRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const path = pathRef.current;
    const section = sectionRef.current;

    if (!path || !section) return;

    const pathLength = path.getTotalLength();

    // Prepare SVG path for drawing animation
    path.style.strokeDasharray = `${pathLength} ${pathLength}`;
    path.style.strokeDashoffset = pathLength;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();

      // Calculate how far the section has moved
      const sectionTop = window.scrollY + rect.top;

      // Start animation when section reaches viewport top
      const scrollDistance = window.scrollY - sectionTop;

      // Animation duration = section height - viewport height
      const maxScroll = section.offsetHeight - window.innerHeight;

      const progress =
        maxScroll > 0
          ? Math.min(Math.max(scrollDistance / maxScroll, 0), 1)
          : 0;

      path.style.strokeDashoffset =
        pathLength - pathLength * progress;
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
    <div className="bg-gray-950">
      <div className="red-string-texts">
      <h1>do you remember?</h1>
    </div>
    <section
      ref={sectionRef}
      className="background-container"
    >
      <div className="line-container">
        <svg
          className="w-full h-auto block"
          viewBox="-120 -130 2028 3246"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMin meet"
        >
          <path
            ref={pathRef}
            d="M40.4533 0.0258865C38.4533 154.526 126.262 423.225 349.953 566.026C597.453 724.026 1137.55 637.502 1234.95 566.026C1512.95 362.026 1355.45 284.526 1339.95 284.526C1266.65 284.526 1234.95 362.026 1339.95 498.026C1503.3 709.594 1760.45 826.026 1611.95 1070.53C1508.09 1241.53 1072.95 1124.21 794.453 1019.21C477.189 899.596 -269.547 1145.71 104.453 1693.71C314.962 2002.16 708.953 1948.53 863.565 1751.03C863.565 1751.03 933.802 1673.05 966.953 1623.21C1000.1 1573.37 1034.92 1507.13 1040.45 1488.71C1045.99 1470.29 1053.94 1449.09 1051.45 1440.71C1048.97 1432.33 1047.32 1424.92 1040.45 1421.21C1033.58 1417.49 1028.09 1419.59 1020.45 1421.21C1012.81 1422.83 996.742 1436.59 987.303 1446.71C977.864 1456.83 972.914 1465.23 966.953 1475.71C960.993 1486.19 953.953 1503.71 953.953 1503.71C953.953 1503.71 937.107 1467.73 922.953 1446.71C908.8 1425.69 891.964 1405.09 881.453 1396.21C870.942 1387.33 863.877 1380.85 852.453 1376.21C841.03 1371.57 832.81 1367.89 821.453 1370.21C810.096 1372.53 804.151 1377.54 796.453 1386.21C788.755 1394.88 782.301 1413.27 783.453 1431.71C784.605 1450.15 789.283 1459.29 796.453 1475.71C803.623 1492.13 831.007 1531.34 852.453 1558.03C873.899 1584.71 899.238 1605.79 936.953 1634.21C974.668 1662.63 1134.45 1719.71 1134.45 1719.71C1384.95 1790.21 1885.78 1750.28 1721.95 1997.03C1542.95 2266.62 1191.95 2308.62 671.953 2383.12C226.826 2446.9 -80.0466 2284.53 37.4534 2250.03C154.953 2215.53 1228.19 2431.64 1345.95 2490.53C1512.95 2574.03 2026.95 2790.53 1401.95 2827.53C901.953 2857.13 349.953 3118.53 136.453 3245.53"
            strokeWidth="4"
            stroke="#E61515"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
    </div>
    
    </>
  );
}

export default AfterPass2;

import { useEffect, useRef, useState, useCallback } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import toplefthand from "../assets/top-left-hand.png";
import bottomrighthand from "../assets/bottom-right-hand.png";
import star1 from "../assets/Star1.png";
import star2 from "../assets/Star2.png";
import star3 from "../assets/Star3.png";
import { useNavigate } from "react-router-dom";


// Outside your Scroll component (adjust top/left % and sizes to match your layout)
const STAR_ITEMS = [
  { src: star1, top: "16%", left: "10%", width: "w-13" , rotate: 15},
  { src: star2, top: "31.5%", left: "22%", width: "w-8", rotate: -10 },
  { src: star3, top: "17%", right: "20%", width: "w-6", rotate : 13 },
  { src: star1, top: "40%", left: "78%", width: "w-10", rotate: -13 },
  { src: star2, top: "52.5%", left: "13%", width: "w-13", rotate: 7 },
  { src: star3, top: "63%", right: "13%", width: "w-8" , rotate: -26},
  { src: star1, top: "74%", left: "8%", width: "w-6" },
  { src: star2, top: "84%", right: "35%", width: "w-13", rotate: 13 },
];

// Reveal wrapper that triggers when the SVG tip gets within `distance` pixels
function Reveal({
  children,
  className = "",
  register,
  distance = 250, // Adjust how close (in px) the red line must get
  immediate = false, // Set true for elements at the very top
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || !register) return;
    const el = ref.current;
    if (!el) return;

    // Register this element so the scroll loop can measure distance to the SVG tip
    return register({
      el,
      distance,
      reveal: () => setIsVisible(true),
      // Optional: uncomment below if you want it to hide again when scrolling back up
      hide: () => setIsVisible(false),
    });
  }, [register, distance, immediate]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Scroll() {
  const pathRef = useRef(null);
  const sectionRef = useRef(null);
  const revealItemsRef = useRef(new Set());

  // Lets each <Reveal> register/unregister itself without causing re-renders
  const registerReveal = useCallback((item) => {
    revealItemsRef.current.add(item);
    return () => revealItemsRef.current.delete(item);
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    const section = sectionRef.current;
    if (!path || !section) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.07,
    });

    const pathLength = path.getTotalLength();
    path.style.strokeDasharray = `${pathLength} ${pathLength}`;
    path.style.strokeDashoffset = pathLength;

    const updatePath = (scrollPos) => {
      const rect = section.getBoundingClientRect();
      const sectionTop = scrollPos + rect.top;
      const scrollDistance = scrollPos - sectionTop;
      const maxScroll = section.offsetHeight - window.innerHeight;

      const progress =
        maxScroll > 0
          ? Math.min(Math.max(scrollDistance / maxScroll, 0), 1)
          : 0;

      const currentLength = pathLength * progress;
      path.style.strokeDashoffset = pathLength - currentLength;

      // 1. Find the exact tip of the red line in SVG coordinates
      const point = path.getPointAtLength(currentLength);
      const ctm = path.getScreenCTM();
      if (!ctm) return;

      // 2. Convert SVG coordinates to viewport (screen) coordinates
      const tipX = point.x * ctm.a + point.y * ctm.c + ctm.e;
      const tipY = point.x * ctm.b + point.y * ctm.d + ctm.f;

      // 3. Check distance from the tip to each registered element
      revealItemsRef.current.forEach((item) => {
        const elRect = item.el.getBoundingClientRect();

        // Closest point on the element's bounding box to the line tip
        const closestX = Math.max(elRect.left, Math.min(tipX, elRect.right));
        const closestY = Math.max(elRect.top, Math.min(tipY, elRect.bottom));
        const dist = Math.hypot(tipX - closestX, tipY - closestY);

        if (dist <= item.distance) {
          item.reveal();
        }
      });
    };

    lenis.on("scroll", (e) => {
      updatePath(e.scroll);
    });

    const handleResize = () => updatePath(lenis.scroll);
    window.addEventListener("resize", handleResize);

    updatePath(window.scrollY);

    return () => {
      window.removeEventListener("resize", handleResize);
      lenis.destroy();
    };
  }, []);

  const navigate = useNavigate();

  const handleClick = (rightAns)=>{
    if(rightAns){
      navigate("/surprise")
    }
    
  }

  

  return (
    <div className="bg-gray-950 text-white overflow-x-hidden">
      <section ref={sectionRef} className="background-container relative">
        {/* Background SVG Red String */}
        <div className="line-container pointer-events-none">
          <svg
            className="w-full h-auto block"
            viewBox="-120 -150 2028 3246"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMin meet"
          >
            <path
              ref={pathRef}
              d="M40.4531 -56C38.4531 98.5 126.262 367.199 349.953 510C597.453 668 1137.55 581.476 1234.95 510C1512.95 306 1355.45 228.5 1339.95 228.5C1266.65 228.5 1234.95 306 1339.95 442C1503.3 653.568 1760.45 770 1611.95 1014.5C1508.1 1185.5 1072.95 1068.18 794.453 963.184C477.189 843.57 -269.547 1089.68 104.453 1637.68C314.962 1946.13 708.953 1892.5 863.565 1695C863.565 1695 933.802 1617.02 966.953 1567.18C1000.1 1517.35 1034.92 1451.1 1040.45 1432.68C1045.99 1414.27 1053.94 1393.07 1051.45 1384.68C1048.97 1376.3 1047.32 1368.9 1040.45 1365.18C1033.58 1361.47 1028.09 1363.57 1020.45 1365.18C1012.81 1366.8 996.742 1380.57 987.303 1390.68C977.864 1400.8 972.914 1409.2 966.953 1419.68C960.993 1430.16 953.953 1447.68 953.953 1447.68C953.953 1447.68 937.106 1411.7 922.953 1390.68C908.8 1369.67 891.964 1349.06 881.453 1340.18C870.942 1331.31 863.877 1324.83 852.453 1320.18C841.03 1315.54 832.81 1311.87 821.453 1314.18C810.096 1316.5 804.151 1321.52 796.453 1330.18C788.755 1338.85 782.301 1357.24 783.453 1375.68C784.605 1394.13 789.283 1403.26 796.453 1419.68C803.623 1436.1 831.007 1475.32 852.453 1502C873.899 1528.68 899.238 1549.77 936.953 1578.18C974.668 1606.6 1134.45 1663.68 1134.45 1663.68C1384.95 1734.18 1885.78 1694.25 1721.95 1941C1542.95 2210.6 1114 2218 594.001 2292.5C148.874 2356.27 -72.2799 2071.6 29.5007 2003.5C112.453 1948 203.001 2053 148.001 2218C93.0008 2383 -38.9992 2848.5 164.501 2978C368.001 3107.5 1307 2512.5 1615.5 2636.5C1716.88 2677.25 1782 2874.5 1687 3007.5"
              strokeWidth="4"
              stroke="#E61515"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Scroll-triggered Texts and Images Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-auto">
          <div className="top-left-hand absolute top-0 left-0 pointer-events-none">
            <Reveal immediate>
              <img src={toplefthand} alt="top-left-hand" />
            </Reveal>
          </div>

          <div className="red-string-texts text-center absolute top-30 left-1/2 -translate-x-1/2 w-full">
            <Reveal immediate>
              <h1 className="text-4xl mb-5" >do you remember?</h1>
              
              <p className="scroll-instructions">scroll slowly to reveal</p>
            </Reveal>
          </div>
          
          {STAR_ITEMS.map((star, index) => (
            <div
              key={index}
              className="absolute pointer-events-none"
              style={{ top: star.top, left: star.left, right: star.right }}
            >
              <Reveal
                register={registerReveal}
                distance={150}

              >
                <img
                  src={star.src}
                  alt=""
                  className={`${star.width} h-auto block`}
                  style={{ transform: `rotate(${star.rotate || 0}deg)` }}
                />
              </Reveal>
            </div>
          ))}

          {/* Memory 1 */}
          <div className="red-string-texts absolute top-[13%] left-[18%] max-w-sm">
            <Reveal register={registerReveal} distance={10}>
              
              <p className="text-lg text-gray-200">
                Once upon a time,
              </p>
              <br />
              <p className="text-lg text-gray-200">
                I told you,
              </p>
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[25%] right-[17%] max-w-sm">
            <Reveal register={registerReveal} distance={30}>
              
              <p className="text-lg text-gray-200">
                About the 
              </p>
              <br />
              <p className="text-lg text-gray-200">Red String Theory</p>
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[35%] right-[8%] max-w-sm">
            <Reveal register={registerReveal} distance={70}>
              
              <p className="text-lg text-gray-200">
                like 
              </p>
            
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[39%] right-[32%] max-w-sm">
            <Reveal register={registerReveal} distance={100}>
              
              <p className="text-lg text-gray-200">
                How I feel that
              </p>
            
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[32%] left-[32%] max-w-sm">
            <Reveal register={registerReveal} distance={70}>
              
              <p className="text-lg text-gray-200">
                WE 
              </p>
            
            
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[34%] left-[5%] max-w-sm">
            <Reveal register={registerReveal} distance={50}>
              
              <p className="text-lg text-gray-200">
                two are connected 
              </p>
            
            
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[40%] left-[11%] max-w-sm">
            <Reveal register={registerReveal} distance={50}>
              
              <p className="text-lg text-gray-200">
                do you remember?
              </p>
            
            
            </Reveal>
          </div>


          <div className="red-string-texts absolute top-[53%] right-[4%] max-w-sm">
            <Reveal register={registerReveal} distance={20}>
              
              <p className="text-lg text-gray-200">
                I know 
              </p>
              <br />
              <p className="text-lg text-gray-200">
                A lot of things has happened
              </p>
            
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[65%] right-[13%] max-w-sm">
            <Reveal register={registerReveal} distance={250}>
              
              <p className="text-lg text-gray-200">
                A Lot
              </p>
              
            
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[72%] right-[22%] max-w-sm">
            <Reveal register={registerReveal} distance={70}>
              
              <p className="text-lg text-gray-200">
                and you 
              </p>
              
            
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[70%] right-[45%] max-w-sm">
            <Reveal register={registerReveal} distance={100}>
              
              <p className="text-lg text-gray-200">
                have always been there 
              </p>
              <br />
              <p className="text-lg text-gray-200">
                with me,
              </p>
              
            
            </Reveal>
          </div>

            <div className="red-string-texts absolute top-[70%] left-[15%] max-w-sm">
            <Reveal register={registerReveal} distance={20}>
              
              <p className="text-lg text-gray-200">
                I am so grateful,
              </p>
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[78.5%] left-[12%] max-w-sm">
            <Reveal register={registerReveal} distance={50}>
              
              <p className="text-lg text-gray-200">
                that I have you by my side
              </p>
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[82%] left-[18%] max-w-sm">
            <Reveal register={registerReveal} distance={175}>
              
              <p className="text-lg text-gray-200">
                MERA GHAR ♥
              </p>
            </Reveal>
          </div>
          
          <div className="red-string-texts absolute top-[88%] left-[10%] max-w-sm">
            <Reveal register={registerReveal} distance={20}>
              
              <p className="text-lg text-gray-200">
                thank you
              </p>
            </Reveal>
          </div>

       

          <div className="red-string-texts absolute top-[92%] left-[22%] max-w-sm">
            <Reveal register={registerReveal} distance={100}>
              
              <p className="text-lg text-gray-200">
                thank you 
              </p>
              <p className="text-lg text-gray-200">
                for everything. 
              </p>

            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[86%] right-[40%] max-w-sm">
            <Reveal register={registerReveal} distance={50}>
              
              <p className="text-3xl text-gray-200">
                Prachi 
              </p>
              

            </Reveal>
          </div>


          <div className="red-string-texts absolute top-[87%] right-[20%] max-w-sm">
            <Reveal register={registerReveal} distance={70}>
              
              <p className="text-3xl text-gray-200">
                I love YOU 
              </p>
            </Reveal>
          </div>

          <div className="red-string-texts absolute top-[83%] right-15 max-w-sm">
            <Reveal register={registerReveal} distance={100}>
              
              <button  onClick={()=>handleClick(true)} id="rightAns"  > 
                    <svg className="w-24 h-24 hover:scale-130" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 16L16 12M16 12L12 8M16 12H8M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </Reveal>
          </div>





          <div className="bottom-right-hand absolute bottom-0 right-0 pointer-events-none">
            <Reveal register={registerReveal} distance={300}>
              <img src={bottomrighthand} alt="bottom-right-hand" />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Scroll;

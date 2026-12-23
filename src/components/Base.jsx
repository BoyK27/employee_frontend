import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion as Motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

import imgLeftPage from "../assets/landing/eed6fb3fbbdb9011.svg";
import imgRightPage from "../assets/landing/58e468f8f6e28d8b.svg";
import imgStar from "../assets/landing/4be2954b33ca33ae.svg";
import imgArrow from "../assets/landing/2aab05b2815da2a5.svg";
import imgSchool from "../assets/landing/4f73bb1675a61f34.svg";
import imgArrow1 from "../assets/landing/488d680e9b727b7b.svg";
import imgDown from "../assets/landing/287aaadc89bebb37.svg";
import imgLock from "../assets/landing/0ef76666702d3125.svg";
import imgPlanField from "../assets/landing/dfb16f93bb45ffdb.svg";
import imgPlanField1 from "../assets/landing/f730ea12d7dcf8eb.svg";
import imgSurveyMark from "../assets/landing/be0d22e80d396c5a.svg";
import imgTerrain from "../assets/landing/cfdd152ac6e0b541.svg";
import imgOrchardTree from "../assets/landing/d0ba46f69d845860.svg";
import imgSchoolShell from "../assets/landing/a80d23f4b3b221ab.svg";
import imgRoof from "../assets/landing/15ca8c92d7f1ff92.svg";
import imgEntryPavilion from "../assets/landing/205b838052707cae.svg";
import imgSchoolPennant from "../assets/landing/fdf664de3b82d94e.svg";
import imgWalker from "../assets/landing/fb28d02fc2f055e3.svg";
import imgWalker1 from "../assets/landing/ecae2b03a96125da.svg";
import imgSchool1 from "../assets/landing/ec2bce1fd1b66d55.svg";
import imgAttendance from "../assets/landing/47878b58dacbac2c.svg";
import imgBook from "../assets/landing/9bd9a680d39b34ff.svg";
import imgPeople from "../assets/landing/2ca575fa166c5bfd.svg";
import imgArrow2 from "../assets/landing/5b95860b10fca1a8.svg";
import imgGrid from "../assets/landing/b5f8d08d36b40a09.svg";
import imgPen from "../assets/landing/1e558c754565ecfa.svg";
import imgCap from "../assets/landing/a6e308c7454624be.svg";
import imgArrow3 from "../assets/landing/387c1f2e03fabd9d.svg";
import imgLeftPage1 from "../assets/landing/ab28d76d9ee3830c.svg";
import imgRightPage1 from "../assets/landing/35cf0ba2d6a714b8.svg";
import imgStar1 from "../assets/landing/5eed2edf34a69fa0.svg";
import imgUp from "../assets/landing/0e1228b272a30b10.svg";

const NAV_LINKS = [
  { label: "School essentials", href: "#school-essentials", nodeId: "211:18" },
  { label: "Portal access", href: "#portal-access", nodeId: "211:19" },
  { label: "Help", href: "#sign-in-help", nodeId: "211:20" },
];

const COMMUNITY_ROLES = [
  { label: "School administrators", containerId: "211:60", textId: "211:62" },
  { label: "Teachers & staff", containerId: "211:63", textId: "211:65" },
  { label: "Students", containerId: "211:66", textId: "211:68" },
];

const ESSENTIALS_CARDS = [
  {
    nodeId: "211:12848",
    headerId: "211:12849",
    iconBoxId: "211:12850",
    iconId: "211:12851",
    copyId: "211:12855",
    titleId: "211:12856",
    descId: "211:12857",
    icon: imgAttendance,
    title: "Attendance & leave",
    description:
      "Track student and staff attendance, review attendance reports, and manage leave.",
  },
  {
    nodeId: "211:12858",
    headerId: "211:12859",
    iconBoxId: "211:12860",
    iconId: "211:12861",
    copyId: "211:12864",
    titleId: "211:12865",
    descId: "211:12866",
    icon: imgBook,
    title: "Classes, marks & results",
    description:
      "Organize classes and subjects, enter marks, and prepare report cards.",
  },
  {
    nodeId: "211:12867",
    headerId: "211:12868",
    iconBoxId: "211:12869",
    iconId: "211:12870",
    copyId: "211:12875",
    titleId: "211:12876",
    descId: "211:12877",
    icon: imgPeople,
    title: "Student & staff records",
    description:
      "Manage student and employee records and organize staff by department.",
  },
];

const PORTAL_ROLES = [
  {
    nodeId: "211:12892",
    iconBoxId: "211:12893",
    iconId: "211:12894",
    copyId: "211:12899",
    titleId: "211:12900",
    descId: "211:12901",
    icon: imgGrid,
    title: "Administrators",
    description: "Manage school records, attendance, and academics.",
  },
  {
    nodeId: "211:12903",
    iconBoxId: "211:12904",
    iconId: "211:12905",
    copyId: "211:12907",
    titleId: "211:12908",
    descId: "211:12909",
    icon: imgPen,
    title: "Teachers & staff",
    description: "Use your staff dashboard to enter marks.",
  },
  {
    nodeId: "211:12911",
    iconBoxId: "211:12912",
    iconId: "211:12913",
    copyId: "211:12915",
    titleId: "211:12916",
    descId: "211:12917",
    icon: imgCap,
    title: "Students",
    description: "Open your student dashboard or submit a leave request.",
  },
];

const SIGN_IN_QUESTIONS = [
  {
    nodeId: "211:12925",
    copyId: "211:12927",
    titleId: "211:12928",
    descId: "211:12929",
    question: "Which email should I use?",
    answer:
      "Use the email address your school assigned to your M\u2011Hub Orchard account.",
  },
  {
    nodeId: "211:12931",
    copyId: "211:12933",
    titleId: "211:12934",
    descId: "211:12935",
    question: "What if I forgot my password?",
    answer:
      "Choose \u201cForgot Password?\u201d on the login page to start resetting your password.",
  },
  {
    nodeId: "211:12937",
    copyId: "211:12939",
    titleId: "211:12940",
    descId: "211:12941",
    question: "Who can help if I don\u2019t have an account?",
    answer:
      "Contact your school administrator to request access or confirm your account details.",
  },
];

const SURVEY_MARKS = [
  { nodeId: "211:12637", insetClass: "inset-[19.27%_89.33%_78.78%_9.33%]" },
  { nodeId: "211:12639", insetClass: "inset-[9.76%_72%_88.29%_26.67%]" },
  { nodeId: "211:12641", insetClass: "inset-[21.46%_17.5%_76.59%_81.17%]" },
  { nodeId: "211:12643", insetClass: "inset-[75.61%_7.17%_22.44%_91.5%]" },
  { nodeId: "211:12645", insetClass: "inset-[78.05%_82.67%_20%_16%]" },
  { nodeId: "211:12647", insetClass: "inset-[91.22%_32.17%_6.83%_66.5%]" },
];

const WEST_ORCHARD_TREES = [
  { nodeId: "211:12664", insetClass: "inset-[21.22%_53.17%_67.8%_41.5%]" },
  { nodeId: "211:12670", insetClass: "inset-[26.83%_61%_62.2%_33.67%]" },
  { nodeId: "211:12676", insetClass: "inset-[32.2%_68.83%_56.83%_25.83%]" },
  { nodeId: "211:12682", insetClass: "inset-[37.8%_76.67%_51.22%_18%]" },
  { nodeId: "211:12688", insetClass: "inset-[42.68%_83.67%_46.34%_11%]" },
];

const EAST_ORCHARD_TREES = [
  { nodeId: "211:12767", insetClass: "inset-[49.76%_13.33%_39.27%_81.33%]" },
  { nodeId: "211:12773", insetClass: "inset-[52.2%_8.17%_36.83%_86.5%]" },
  { nodeId: "211:12779", insetClass: "inset-[55.12%_20.83%_33.9%_73.83%]" },
  { nodeId: "211:12785", insetClass: "inset-[57.56%_15.67%_31.46%_79%]" },
  { nodeId: "211:12791", insetClass: "inset-[60.49%_28.33%_28.54%_66.33%]" },
  { nodeId: "211:12797", insetClass: "inset-[62.93%_23.17%_26.1%_71.5%]" },
  { nodeId: "211:12803", insetClass: "inset-[65.61%_35.83%_23.41%_58.83%]" },
  { nodeId: "211:12809", insetClass: "inset-[68.05%_30.67%_20.98%_64%]" },
  { nodeId: "211:12815", insetClass: "inset-[70.98%_43.5%_18.05%_51.17%]" },
  { nodeId: "211:12821", insetClass: "inset-[73.41%_38.33%_15.61%_56.33%]" },
];

const EXPO_OUT = [0.16, 1, 0.3, 1];

const PARALLAX_SPRING = { stiffness: 170, damping: 24, mass: 0.6 };

function getRevealProps(delay, yOffset, duration, prefersReducedMotion) {
  if (prefersReducedMotion) {
    return {
      initial: false,
      animate: { opacity: 1, x: 0, y: 0, scale: 1 },
      transition: { duration: 0 },
    };
  }
  return {
    initial: { opacity: 0, y: yOffset },
    animate: { opacity: 1, y: 0 },
    transition: { duration, delay, ease: EXPO_OUT },
  };
}

function getDioramaTreeProps(delay, prefersReducedMotion) {
  if (prefersReducedMotion) {
    return {
      initial: false,
      animate: { opacity: 1, scale: 1, y: 0 },
      transition: { duration: 0 },
    };
  }
  return {
    style: { transformOrigin: "50% 90%" },
    initial: { opacity: 0, scale: 0.68, y: 8 },
    animate: { opacity: 1, scale: 1, y: 0 },
    transition: { type: "spring", stiffness: 310, damping: 22, delay },
  };
}

const OrchardEmblem = ({
  size,
  leftPage,
  rightPage,
  star,
  emblemId,
  frameId,
  leftId,
  rightId,
  starId,
}) => (
  <div
    className="relative shrink-0"
    style={{ width: size, height: size }}
    data-node-id={emblemId}
  >
    <div
      className="absolute inset-0 overflow-hidden"
      data-node-id={frameId}
    >
      <div
        className="absolute inset-[25.96%_52.88%_12.98%_12.02%]"
        data-node-id={leftId}
      >
        <img
          alt=""
          className="absolute inset-0 block size-full max-w-none"
          src={leftPage}
        />
      </div>
      <div
        className="absolute inset-[25.96%_12.02%_12.98%_52.88%]"
        data-node-id={rightId}
      >
        <img
          alt=""
          className="absolute inset-0 block size-full max-w-none"
          src={rightPage}
        />
      </div>
      <div
        className="absolute inset-[12.02%_42.84%_74.4%_42.84%]"
        data-node-id={starId}
      >
        <img
          alt=""
          className="absolute inset-0 block size-full max-w-none"
          src={star}
        />
      </div>
    </div>
  </div>
);

const OrchardTreeGroup = ({
  trees,
  groupNodeId,
  baseDelay,
  prefersReducedMotion,
}) => (
  <div className="contents" data-node-id={groupNodeId}>
    {trees.map(({ nodeId, insetClass }, index) => (
      <Motion.div
        key={nodeId}
        className={`absolute ${insetClass}`}
        data-node-id={nodeId}
        {...getDioramaTreeProps(
          baseDelay + index * 0.032,
          prefersReducedMotion,
        )}
      >
        <img
          alt=""
          className="absolute inset-0 block size-full max-w-none"
          src={imgOrchardTree}
        />
      </Motion.div>
    ))}
  </div>
);

const CampusIllustration = ({
  prefersReducedMotion,
  smoothPointerX,
  smoothPointerY,
}) => {
  const gridX = useTransform(smoothPointerX, [-1, 1], [-2.5, 2.5]);
  const gridY = useTransform(smoothPointerY, [-1, 1], [-2, 2]);
  const terrainX = useTransform(smoothPointerX, [-1, 1], [-4.5, 4.5]);
  const terrainY = useTransform(smoothPointerY, [-1, 1], [-3.5, 3.5]);
  const buildingX = useTransform(smoothPointerX, [-1, 1], [-7, 7]);
  const buildingY = useTransform(smoothPointerY, [-1, 1], [-5.5, 5.5]);
  const foregroundX = useTransform(smoothPointerX, [-1, 1], [-9.5, 9.5]);
  const foregroundY = useTransform(smoothPointerY, [-1, 1], [-7, 7]);

  return (
    <div
      className="relative aspect-[600/410] w-full bg-[#162d3a] overflow-hidden"
      data-node-id="211:53"
      role="img"
      aria-label="Isometric illustration of the M-Hub Orchard school campus with orchard trees and campus walkways"
    >
      <div className="absolute inset-0" data-node-id="211:70">
        <div
          className="absolute inset-0 overflow-hidden"
          data-node-id="211:12630"
        >
          <Motion.div
            className="absolute inset-0"
            style={prefersReducedMotion ? undefined : { x: gridX, y: gridY }}
          >
            <div className="contents" data-node-id="211:12631">
              <img
                alt=""
                className="absolute inset-0 block size-full max-w-none"
                src={imgPlanField}
              />
              <img
                alt=""
                className="absolute inset-0 block size-full max-w-none"
                src={imgPlanField1}
              />
              <div className="contents" data-node-id="211:12636">
                {SURVEY_MARKS.map(({ nodeId, insetClass }, index) => (
                  <Motion.div
                    key={nodeId}
                    className={`absolute ${insetClass}`}
                    data-node-id={nodeId}
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 0.68 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.45, delay: 0.22 + index * 0.04 }
                    }
                  >
                    <img
                      alt=""
                      className="absolute inset-0 block size-full max-w-none"
                      src={imgSurveyMark}
                    />
                  </Motion.div>
                ))}
              </div>
            </div>
          </Motion.div>

          <Motion.div
            className="absolute inset-0"
            style={
              prefersReducedMotion ? undefined : { x: terrainX, y: terrainY }
            }
          >
            <Motion.div
              className="absolute inset-[25.85%_4.17%_8.29%_5%]"
              data-node-id="211:12649"
              {...getRevealProps(0.26, 14, 0.55, prefersReducedMotion)}
            >
              <img
                alt=""
                className="absolute inset-0 block size-full max-w-none"
                src={imgTerrain}
              />
            </Motion.div>
          </Motion.div>

          <Motion.div
            className="absolute inset-0"
            style={
              prefersReducedMotion
                ? undefined
                : { x: foregroundX, y: foregroundY }
            }
          >
            <OrchardTreeGroup
              trees={WEST_ORCHARD_TREES}
              groupNodeId="211:12663"
              baseDelay={0.48}
              prefersReducedMotion={prefersReducedMotion}
            />
          </Motion.div>

          <Motion.div
            className="absolute inset-0"
            style={
              prefersReducedMotion ? undefined : { x: buildingX, y: buildingY }
            }
          >
            <Motion.div
              className="absolute inset-[27.8%_27.33%_30.38%_29.83%]"
              data-node-id="211:12694"
              {...getRevealProps(0.38, 16, 0.55, prefersReducedMotion)}
            >
              <img
                alt=""
                className="absolute inset-0 block size-full max-w-none"
                src={imgSchoolShell}
              />
            </Motion.div>

            <Motion.div
              className="absolute inset-[17.47%_26.67%_50.24%_29.17%]"
              data-node-id="211:12740"
              {...getRevealProps(0.5, -12, 0.5, prefersReducedMotion)}
            >
              <img
                alt=""
                className="absolute inset-0 block size-full max-w-none"
                src={imgRoof}
              />
            </Motion.div>

            <Motion.div
              className="absolute inset-[20.47%_45.67%_32.93%_35.17%]"
              data-node-id="211:12747"
              {...getRevealProps(0.56, 12, 0.5, prefersReducedMotion)}
            >
              <img
                alt=""
                className="absolute inset-0 block size-full max-w-none"
                src={imgEntryPavilion}
              />
            </Motion.div>

            <Motion.div
              className="absolute inset-[11.45%_47.33%_79.27%_48.83%]"
              data-node-id="211:12763"
              style={{ transformOrigin: "10% 95%" }}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scaleY: 0.25, y: 6 }
              }
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 280, damping: 18, delay: 0.68 }
              }
            >
              <div className="absolute inset-[0_0_0_-3.7%]">
                <img
                  alt=""
                  className="block size-full max-w-none"
                  src={imgSchoolPennant}
                />
              </div>
            </Motion.div>
          </Motion.div>

          <Motion.div
            className="absolute inset-0"
            style={
              prefersReducedMotion
                ? undefined
                : { x: foregroundX, y: foregroundY }
            }
          >
            <OrchardTreeGroup
              trees={EAST_ORCHARD_TREES}
              groupNodeId="211:12766"
              baseDelay={0.56}
              prefersReducedMotion={prefersReducedMotion}
            />

            <div className="contents" data-node-id="211:12827">
              <Motion.div
                className="absolute inset-[59.54%_59.12%_36.51%_39.28%]"
                data-node-id="211:12828"
                {...getRevealProps(0.84, 6, 0.45, prefersReducedMotion)}
              >
                <div className="absolute inset-[0_0_0_-6.25%]">
                  <img
                    alt=""
                    className="block size-full max-w-none"
                    src={imgWalker}
                  />
                </div>
              </Motion.div>

              <Motion.div
                className="absolute flex inset-[63.08%_63.16%_33.4%_35.42%] items-center justify-center"
                data-node-id="211:12833"
                style={{ containerType: "size" }}
                {...getRevealProps(0.92, 6, 0.45, prefersReducedMotion)}
              >
                <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                  <div className="relative size-full">
                    <div className="absolute inset-[0_0_0_-6.25%]">
                      <img
                        alt=""
                        className="block size-full max-w-none"
                        src={imgWalker1}
                      />
                    </div>
                  </div>
                </div>
              </Motion.div>

              <Motion.div
                className="absolute inset-[53.68%_69.12%_42.37%_29.28%]"
                data-node-id="211:12838"
                {...getRevealProps(0.78, 6, 0.45, prefersReducedMotion)}
              >
                <div className="absolute inset-[0_0_0_-6.25%]">
                  <img
                    alt=""
                    className="block size-full max-w-none"
                    src={imgWalker}
                  />
                </div>
              </Motion.div>
            </div>
          </Motion.div>
        </div>
      </div>
    </div>
  );
};

const Base = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const menuRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, PARALLAX_SPRING);
  const smoothPointerY = useSpring(pointerY, PARALLAX_SPRING);

  const handleCampusPointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleCampusPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "M-Hub Orchard \u2014 School Management Portal";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const menuEl = menuRef.current;
    if (!menuEl) return undefined;

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const syncPopoverAttribute = () => {
      if (mediaQuery.matches) {
        menuEl.removeAttribute("popover");
        menuEl.classList.remove(":popover-open");
      } else {
        menuEl.setAttribute("popover", "auto");
      }
    };

    syncPopoverAttribute();
    mediaQuery.addEventListener("change", syncPopoverAttribute);
    return () => mediaQuery.removeEventListener("change", syncPopoverAttribute);
  }, []);

  const handleMobileMenuToggle = () => {
    const menuEl = menuRef.current;
    if (!menuEl || Object.hasOwn(HTMLElement.prototype, "popover")) return;
    menuEl.classList.toggle(":popover-open");
  };

  const handleNavAnchorClick = () => {
    const menuEl = menuRef.current;
    if (!menuEl) return;
    if (Object.hasOwn(HTMLElement.prototype, "popover")) {
      if (menuEl.matches(":popover-open")) {
        menuEl.hidePopover();
      }
    } else {
      menuEl.classList.remove(":popover-open");
    }
  };

  return (
    <div
      className="orchard-landing min-h-screen bg-white text-[#142134] flex flex-col"
      data-node-id="211:2"
    >
      <a href="#main-content" className="orchard-skip-link">
        Skip to main content
      </a>

      {/* Navigation */}
      <header
        id="top"
        className="bg-[#101729] w-full shrink-0"
        data-node-id="211:3"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-[96px] py-[19px]">
          <div
            className="flex items-center justify-between gap-4 w-full"
            data-node-id="211:11"
          >
            <Link
              to="/"
              className="flex items-center gap-[11px] shrink-0 rounded-[10px]"
              data-node-id="211:12"
            >
              <span
                className="flex items-start overflow-hidden rounded-[10px] shrink-0"
                data-node-id="211:13"
              >
                <OrchardEmblem
                  size={43}
                  leftPage={imgLeftPage}
                  rightPage={imgRightPage}
                  star={imgStar}
                  emblemId="214:88"
                  frameId="214:89"
                  leftId="214:90"
                  rightId="214:92"
                  starId="214:94"
                />
              </span>
              <span
                className="font-bold leading-[26px] text-[20px] text-white tracking-[-0.45px] whitespace-nowrap"
                data-node-id="211:16"
              >
                M-Hub Orchard
              </span>
            </Link>

            <nav aria-label="Primary" className="flex items-center gap-3">
              <button
                type="button"
                popoverTarget="orchard-site-menu"
                popoverTargetAction="toggle"
                aria-controls="orchard-site-menu"
                className="orchard-menu-trigger md:hidden inline-flex items-center justify-center rounded-[9px] border border-[#344558] px-3 py-[9px] text-[14px] font-bold leading-[20px] text-white hover:border-[#556f8c] hover:bg-[#162438]/70 active:scale-[0.98] transition"
                onClick={handleMobileMenuToggle}
              >
                Menu
              </button>

              <ul
                ref={menuRef}
                id="orchard-site-menu"
                className="orchard-site-menu hidden md:flex flex-col md:flex-row items-stretch md:items-center gap-1 md:gap-[36px] rounded-[14px] md:rounded-none border border-[#344558] md:border-0 bg-[#162438] md:bg-transparent p-3 md:p-0 shadow-2xl md:shadow-none font-semibold text-[14px] leading-[20px] text-[#b8c9d4]"
                data-node-id="211:17"
              >
                {NAV_LINKS.map((item) => (
                  <li key={item.nodeId} className="shrink-0">
                    <a
                      href={item.href}
                      onClick={handleNavAnchorClick}
                      className="block rounded-[8px] px-3 py-2 md:p-0 hover:bg-[#1f314b] md:hover:bg-transparent hover:text-white transition-colors whitespace-nowrap"
                      data-node-id={item.nodeId}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <Link
              to="/login"
              className="border border-[#344558] rounded-[9px] px-[14px] py-[9px] inline-flex items-center gap-[10px] font-bold text-[14px] leading-[20px] text-white hover:border-[#556f8c] hover:bg-[#162438]/70 active:scale-[0.98] transition shrink-0 whitespace-nowrap"
              data-node-id="211:21"
            >
              <span data-node-id="211:22">Log in</span>
              <img
                src={imgArrow}
                alt=""
                width={17}
                height={17}
                className="block shrink-0"
                data-node-id="211:23"
              />
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {/* Hero */}
        <section className="bg-[#101729] w-full" data-node-id="211:4">
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-[96px] pt-[47px] pb-[76px]">
            <div
              className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8 w-full"
              data-node-id="211:25"
            >
              <div
                className="flex flex-col gap-[26px] items-start w-full lg:w-[596px] shrink-0"
                data-node-id="211:26"
              >
                <Motion.div
                  className="bg-[#162438] inline-flex gap-[8px] items-center px-[12px] py-[7px] rounded-[99px] shrink-0"
                  data-node-id="211:27"
                  {...getRevealProps(0.04, 10, 0.5, prefersReducedMotion)}
                >
                  <img
                    src={imgSchool}
                    alt=""
                    width={15}
                    height={15}
                    className="block shrink-0"
                    data-node-id="211:28"
                  />
                  <span
                    className="font-bold leading-[16px] text-[#a2f5d7] text-[11px] tracking-[1.45px] uppercase"
                    data-node-id="211:30"
                  >
                    THE SCHOOL MANAGEMENT PORTAL
                  </span>
                </Motion.div>

                <h1
                  className="font-black text-[40px] sm:text-[56px] lg:text-[68px] leading-[1.1] lg:leading-[80px] tracking-[-1.6px] lg:tracking-[-3.15px] sm:whitespace-nowrap"
                  data-node-id="211:31"
                >
                  <Motion.span
                    className="block text-white"
                    data-node-id="211:32"
                    {...getRevealProps(0.1, 22, 0.65, prefersReducedMotion)}
                  >
                    Where school
                  </Motion.span>
                  <Motion.span
                    className="block text-[#a2f5d7]"
                    data-node-id="211:33"
                    {...getRevealProps(0.18, 22, 0.65, prefersReducedMotion)}
                  >
                    comes together.
                  </Motion.span>
                </h1>

                <Motion.p
                  className="font-normal leading-[28px] sm:leading-[30px] text-[#b8c9d4] text-[17px] sm:text-[19px] max-w-[480px]"
                  data-node-id="211:34"
                  {...getRevealProps(0.27, 16, 0.6, prefersReducedMotion)}
                >
                  M&#8209;Hub Orchard brings attendance, academics, and
                  day-to-day school administration together in one portal for
                  staff and students.
                </Motion.p>

                <Motion.div
                  className="flex flex-wrap gap-[12px] items-start"
                  data-node-id="211:35"
                  {...getRevealProps(0.35, 14, 0.55, prefersReducedMotion)}
                >
                  <Link
                    to="/login"
                    className="group bg-[#a2f5d7] inline-flex gap-[10px] items-center px-[20px] py-[15px] rounded-[9px] font-bold text-[15px] leading-[22px] text-[#101729] hover:bg-[#8deece] hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none transition-all duration-200 whitespace-nowrap"
                    data-node-id="211:36"
                  >
                    <span data-node-id="211:37">Log in to dashboard</span>
                    <img
                      src={imgArrow1}
                      alt=""
                      width={17}
                      height={17}
                      className="block shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                      data-node-id="211:38"
                    />
                  </Link>

                  <a
                    href="#school-essentials"
                    className="group border border-[#344558] inline-flex gap-[10px] items-center px-[20px] py-[15px] rounded-[9px] font-bold text-[15px] leading-[22px] text-white hover:border-[#556f8c] hover:bg-[#162438]/70 hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none transition-all duration-200 whitespace-nowrap"
                    data-node-id="211:40"
                  >
                    <span data-node-id="211:41">Explore the portal</span>
                    <img
                      src={imgDown}
                      alt=""
                      width={17}
                      height={17}
                      className="block shrink-0 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transform-none"
                      data-node-id="211:42"
                    />
                  </a>
                </Motion.div>

                <Motion.div
                  className="inline-flex gap-[7px] items-center"
                  data-node-id="211:44"
                  {...getRevealProps(0.43, 10, 0.5, prefersReducedMotion)}
                >
                  <img
                    src={imgLock}
                    alt=""
                    width={15}
                    height={15}
                    className="block shrink-0"
                    data-node-id="211:45"
                  />
                  <p
                    className="font-medium leading-[20px] text-[#b8c9d4] text-[13px]"
                    data-node-id="211:48"
                  >
                    Use the account provided by your school.
                  </p>
                </Motion.div>
              </div>

              <Motion.div
                className="bg-[#162438] border border-[#344558] hover:border-[#49637d] transition-colors duration-300 flex flex-col items-start overflow-hidden rounded-[20px] w-full max-w-[602px] shrink-0"
                data-node-id="211:49"
                onPointerMove={handleCampusPointerMove}
                onPointerLeave={handleCampusPointerLeave}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: 24, scale: 0.985 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.7, delay: 0.16, ease: EXPO_OUT }
                }
              >
                <div
                  className="flex items-center justify-between leading-[16px] px-[20px] py-[15px] text-[11px] w-full"
                  data-node-id="211:50"
                >
                  <span
                    className="font-bold text-[#a2f5d7] tracking-[1.3px] uppercase"
                    data-node-id="211:51"
                  >
                    THE ORCHARD CAMPUS
                  </span>
                  <span
                    className="font-medium text-[#b8c9d4] tracking-[1.05px] uppercase"
                    data-node-id="211:52"
                  >
                    CAMPUS LIFE
                  </span>
                </div>

                <CampusIllustration
                  prefersReducedMotion={prefersReducedMotion}
                  smoothPointerX={smoothPointerX}
                  smoothPointerY={smoothPointerY}
                />

                <div
                  className="flex gap-[10px] items-center px-[20px] py-[14px] w-full"
                  data-node-id="211:54"
                >
                  <img
                    src={imgSchool1}
                    alt=""
                    width={17}
                    height={17}
                    className="block shrink-0"
                    data-node-id="211:55"
                  />
                  <p
                    className="font-medium leading-[18px] text-[#b8c9d4] text-[12px]"
                    data-node-id="211:57"
                  >
                    One place for your school community
                  </p>
                </div>
              </Motion.div>
            </div>
          </div>
        </section>

        {/* School community */}
        <section
          className="orchard-light-surface bg-[#eaf8f2] w-full"
          data-node-id="211:5"
        >
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-[96px] py-[23px]">
            <div
              className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 w-full"
              data-node-id="211:58"
            >
              <p
                className="font-bold leading-[17px] text-[#00665d] text-[11px] tracking-[1.35px] uppercase whitespace-nowrap"
                data-node-id="211:59"
              >
                BUILT FOR THE WHOLE SCHOOL
              </p>
              {COMMUNITY_ROLES.map((role) => (
                <div
                  key={role.containerId}
                  className="flex items-center shrink-0"
                  data-node-id={role.containerId}
                >
                  <p
                    className="font-semibold leading-[22px] text-[#142134] text-[15px] whitespace-nowrap"
                    data-node-id={role.textId}
                  >
                    {role.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* School essentials */}
        <section
          id="school-essentials"
          className="orchard-light-surface bg-white w-full scroll-mt-4"
          data-node-id="211:6"
        >
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-[96px] pt-[82px] pb-[86px] flex flex-col gap-[34px]">
            <div
              className="flex flex-col gap-[10px] items-start w-full"
              data-node-id="211:12843"
            >
              <p
                className="font-bold leading-[18px] text-[#00665d] text-[12px] tracking-[1.35px] uppercase"
                data-node-id="211:12844"
              >
                SCHOOL ESSENTIALS
              </p>
              <h2
                className="font-black leading-[1.17] lg:leading-[54px] text-[#142134] text-[34px] sm:text-[42px] lg:text-[46px] tracking-[-1.2px] lg:tracking-[-1.9px]"
                data-node-id="211:12845"
              >
                What you can do in Orchard
              </h2>
              <p
                className="font-normal leading-[26px] text-[#4c6070] text-[17px]"
                data-node-id="211:12846"
              >
                Attendance, marks, and school records in one place.
              </p>
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-[20px] w-full"
              data-node-id="211:12847"
            >
              {ESSENTIALS_CARDS.map((card) => (
                <article
                  key={card.nodeId}
                  className="bg-[#f5f9f7] border border-[#d8e6e1] flex flex-col gap-[25px] items-start px-[28px] py-[27px] rounded-[17px]"
                  data-node-id={card.nodeId}
                >
                  <div
                    className="flex items-center justify-between w-full"
                    data-node-id={card.headerId}
                  >
                    <div
                      className="bg-[#eaf8f2] flex items-start p-[12px] rounded-[10px] shrink-0"
                      data-node-id={card.iconBoxId}
                    >
                      <img
                        src={card.icon}
                        alt=""
                        width={24}
                        height={24}
                        className="block shrink-0"
                        data-node-id={card.iconId}
                      />
                    </div>
                  </div>
                  <div
                    className="flex flex-col gap-[8px] items-start w-full"
                    data-node-id={card.copyId}
                  >
                    <h3
                      className="font-bold leading-[29px] text-[#142134] text-[22px] tracking-[-0.55px] w-full"
                      data-node-id={card.titleId}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="font-normal leading-[24px] text-[#4c6070] text-[15px] w-full"
                      data-node-id={card.descId}
                    >
                      {card.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Portal access */}
        <section
          id="portal-access"
          className="orchard-light-surface bg-[#eaf8f2] w-full scroll-mt-4"
          data-node-id="211:7"
        >
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-[96px] py-[84px]">
            <div
              className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 lg:gap-8 w-full"
              data-node-id="211:12878"
            >
              <div
                className="flex flex-col gap-[18px] items-start w-full lg:w-[470px] shrink-0"
                data-node-id="211:12879"
              >
                <p
                  className="font-bold leading-[18px] text-[#00665d] text-[12px] tracking-[1.35px] uppercase"
                  data-node-id="211:12880"
                >
                  PORTAL ACCESS
                </p>
                <h2
                  className="font-black leading-[1.12] lg:leading-[50px] text-[#142134] text-[34px] sm:text-[42px] lg:text-[45px] tracking-[-1.2px] lg:tracking-[-1.9px] max-w-[465px]"
                  data-node-id="211:12881"
                >
                  <span className="block">A dashboard</span>
                  <span className="block">for every role.</span>
                </h2>
                <p
                  className="font-normal leading-[27px] text-[#4c6070] text-[17px] max-w-[412px]"
                  data-node-id="211:12882"
                >
                  Use the email and password your school provides. Orchard opens
                  the dashboard for your role.
                </p>
                <div
                  className="flex gap-[9px] items-center"
                  data-node-id="211:12883"
                >
                  <img
                    src={imgArrow2}
                    alt=""
                    width={17}
                    height={17}
                    className="block shrink-0"
                    data-node-id="211:12884"
                  />
                  <p
                    className="font-semibold leading-[21px] text-[#0d4e47] text-[14px]"
                    data-node-id="211:12886"
                  >
                    Everyone starts on the same login page.
                  </p>
                </div>
              </div>

              <div
                className="bg-white border border-[#c7ded5] flex flex-col items-start px-[24px] py-[22px] rounded-[19px] w-full lg:w-[612px] shrink-0"
                data-node-id="211:12887"
              >
                <div
                  className="flex items-center justify-between pb-[16px] pt-[4px] px-[3px] w-full"
                  data-node-id="211:12888"
                >
                  <h3
                    className="font-bold leading-[24px] text-[#142134] text-[16px]"
                    data-node-id="211:12889"
                  >
                    Portal dashboards
                  </h3>
                </div>

                <ul className="w-full divide-y divide-[#d8e6e1] border-t border-[#d8e6e1]">
                  {PORTAL_ROLES.map((role) => (
                    <li
                      key={role.nodeId}
                      className="flex gap-[14px] items-center px-[3px] py-[14px] w-full"
                      data-node-id={role.nodeId}
                    >
                      <div
                        className="bg-[#eaf8f2] flex items-start p-[10px] rounded-[10px] shrink-0"
                        data-node-id={role.iconBoxId}
                      >
                        <img
                          src={role.icon}
                          alt=""
                          width={20}
                          height={20}
                          className="block shrink-0"
                          data-node-id={role.iconId}
                        />
                      </div>
                      <div
                        className="flex flex-col gap-[2px] items-start min-w-0"
                        data-node-id={role.copyId}
                      >
                        <h4
                          className="font-bold leading-[23px] text-[#142134] text-[16px]"
                          data-node-id={role.titleId}
                        >
                          {role.title}
                        </h4>
                        <p
                          className="font-normal leading-[21px] text-[#4c6070] text-[14px]"
                          data-node-id={role.descId}
                        >
                          {role.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Sign-in help */}
        <section
          id="sign-in-help"
          className="orchard-light-surface bg-white w-full scroll-mt-4"
          data-node-id="211:8"
        >
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-[96px] pt-[81px] pb-[88px]">
            <div
              className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-8 w-full"
              data-node-id="211:12918"
            >
              <div
                className="flex flex-col gap-[12px] items-start w-full lg:w-[440px] shrink-0"
                data-node-id="211:12919"
              >
                <p
                  className="font-bold leading-[18px] text-[#00665d] text-[12px] tracking-[1.35px] uppercase"
                  data-node-id="211:12920"
                >
                  SIGN-IN HELP
                </p>
                <h2
                  className="font-black leading-[1.18] lg:leading-[50px] text-[#142134] text-[34px] sm:text-[40px] lg:text-[42px] tracking-[-1.2px] lg:tracking-[-1.7px]"
                  data-node-id="211:12921"
                >
                  Need help signing in?
                </h2>
                <p
                  className="font-normal leading-[27px] text-[#4c6070] text-[17px] max-w-[340px]"
                  data-node-id="211:12922"
                >
                  Here&rsquo;s how to get into your account or find help if
                  you&rsquo;re locked out.
                </p>
              </div>

              <div
                className="w-full lg:w-[700px] shrink-0 border-y border-[#d8e6e1] divide-y divide-[#d8e6e1]"
                data-node-id="211:12923"
              >
                {SIGN_IN_QUESTIONS.map((item) => (
                  <div
                    key={item.nodeId}
                    className="py-[16px] w-full"
                    data-node-id={item.nodeId}
                  >
                    <div
                      className="flex flex-col gap-[4px] items-start w-full"
                      data-node-id={item.copyId}
                    >
                      <h3
                        className="font-bold leading-[24px] text-[#142134] text-[17px] tracking-[-0.2px]"
                        data-node-id={item.titleId}
                      >
                        {item.question}
                      </h3>
                      <p
                        className="font-normal leading-[23px] text-[#4c6070] text-[15px] w-full"
                        data-node-id={item.descId}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard invitation */}
        <section
          className="orchard-light-surface bg-[#a2f5d7] w-full"
          data-node-id="211:9"
        >
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-[96px] py-[53px]">
            <div
              className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 w-full"
              data-node-id="211:12943"
            >
              <div
                className="flex flex-col gap-[9px] items-start"
                data-node-id="211:12944"
              >
                <p
                  className="font-bold leading-[17px] text-[#0d4e47] text-[11px] tracking-[1.4px] uppercase"
                  data-node-id="211:12945"
                >
                  YOUR SCHOOL PORTAL
                </p>
                <h2
                  className="font-black leading-[1.15] lg:leading-[51px] text-[#101729] text-[32px] sm:text-[40px] lg:text-[44px] tracking-[-1.2px] lg:tracking-[-1.8px]"
                  data-node-id="211:12946"
                >
                  Ready to open your dashboard?
                </h2>
                <p
                  className="font-normal leading-[25px] text-[#0d4e47] text-[16px]"
                  data-node-id="211:12947"
                >
                  Sign in with the account provided by your school.
                </p>
              </div>

              <Link
                to="/login"
                className="bg-[#101729] inline-flex gap-[10px] items-center px-[21px] py-[16px] rounded-[9px] font-bold text-[15px] leading-[22px] text-white hover:bg-[#19243d] active:scale-[0.98] transition shrink-0 whitespace-nowrap"
                data-node-id="211:12948"
              >
                <span data-node-id="211:12949">Log in to dashboard</span>
                <img
                  src={imgArrow3}
                  alt=""
                  width={18}
                  height={18}
                  className="block shrink-0"
                  data-node-id="211:12950"
                />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#101729] w-full shrink-0" data-node-id="211:10">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-[96px] pt-[33px] pb-[26px] flex flex-col gap-[24px]">
          <div
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 w-full"
            data-node-id="211:12952"
          >
            <Link
              to="/"
              className="flex items-center gap-[10px] shrink-0 rounded-[9px]"
              data-node-id="211:12953"
            >
              <span
                className="flex items-start overflow-hidden rounded-[9px] shrink-0"
                data-node-id="211:12954"
              >
                <OrchardEmblem
                  size={40}
                  leftPage={imgLeftPage1}
                  rightPage={imgRightPage1}
                  star={imgStar1}
                  emblemId="214:96"
                  frameId="214:97"
                  leftId="214:98"
                  rightId="214:100"
                  starId="214:102"
                />
              </span>
              <span
                className="font-bold leading-[25px] text-[19px] text-white tracking-[-0.4px] whitespace-nowrap"
                data-node-id="211:12957"
              >
                M-Hub Orchard
              </span>
            </Link>

            <nav aria-label="Footer">
              <ul
                className="flex flex-wrap gap-[25px] items-center text-[14px] leading-[20px]"
                data-node-id="211:12958"
              >
                <li>
                  <a
                    href="#school-essentials"
                    className="font-semibold text-[#b8c9d4] hover:text-white transition-colors whitespace-nowrap"
                    data-node-id="211:12959"
                  >
                    School essentials
                  </a>
                </li>
                <li>
                  <a
                    href="#sign-in-help"
                    className="font-semibold text-[#b8c9d4] hover:text-white transition-colors whitespace-nowrap"
                    data-node-id="211:12960"
                  >
                    Sign-in help
                  </a>
                </li>
                <li>
                  <Link
                    to="/login"
                    className="font-bold text-[#a2f5d7] hover:text-[#c7faea] transition-colors whitespace-nowrap"
                    data-node-id="211:12961"
                  >
                    Log in
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div
            className="bg-[#344558] h-px w-full"
            data-node-id="211:12962"
          />

          <div
            className="flex items-center justify-between gap-4 w-full"
            data-node-id="211:12963"
          >
            <p
              className="font-normal leading-[20px] text-[#b8c9d4] text-[13px]"
              data-node-id="211:12964"
            >
              &copy; 2026 M-Hub Orchard
            </p>
            <a
              href="#top"
              className="inline-flex gap-[7px] items-center font-semibold leading-[20px] text-[#b8c9d4] hover:text-white text-[13px] transition-colors whitespace-nowrap"
              data-node-id="211:12965"
            >
              <span data-node-id="211:12966">Back to top</span>
              <img
                src={imgUp}
                alt=""
                width={14}
                height={14}
                className="block shrink-0"
                data-node-id="211:12967"
              />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Base;

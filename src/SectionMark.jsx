// Small technical drawings used as section identifiers.
const drawings = {
  projects: [
    "M8 26H36L49 12H78L93 26H120",
    "M36 26L49 40H78L93 26",
    "M49 12V40M78 12V40",
  ],
  services: [
    "M8 26H25L38 12H57L70 26H89L102 40H120",
    "M8 34H21L36 20H53L67 34H84L97 20H120",
  ],
  stack: [
    "M15 32L61 14L113 32L66 48Z",
    "M15 23L61 5L113 23M15 23L66 39L113 23",
    "M15 14L61 0L113 14",
  ],
  about: [
    "M5 26H22L30 14L40 37L51 9L63 40L75 16L86 31L96 22L105 26H123",
    "M5 42H123",
  ],
  credentials: [
    "M12 39H42V10H12Z M18 17H35M18 23H35M18 29H29",
    "M52 39H82V10H52Z M58 17H75M58 23H75M58 29H69",
    "M91 25L99 33L117 13",
  ],
  contact: [
    "M8 36L41 18L72 32L117 8",
    "M95 8H117V27",
    "M8 43H120",
  ],
};

export default function SectionMark({ type }) {
  return (
    <>
      <span className="section-trace" aria-hidden="true"><span /></span>
      <svg className="section-mark" viewBox="0 0 128 52" fill="none" aria-hidden="true">
        {drawings[type]?.map((path, index) => <path key={index} d={path} pathLength="1" />)}
      </svg>
    </>
  );
}

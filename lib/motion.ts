export const premiumEase = [0.22, 1, 0.36, 1] as const;
export const premiumEaseSoft = [0.16, 1, 0.3, 1] as const;

export const hoverSpring = {
  type: "spring" as const,
  stiffness: 130,
  damping: 20,
  mass: 0.9
};

export function revealTransition(delay = 0) {
  return {
    duration: 0.9,
    ease: premiumEaseSoft,
    delay
  };
}

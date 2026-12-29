import { MotionAdapter } from 'velocex/motion';

const element = document.querySelector<HTMLElement>('#panel');
if (!element) throw new Error('Expected a #panel element');

const motion = MotionAdapter({ duration: 220, easing: 'ease-out' });
const sequence = motion.sequence()
  .animate(element, { opacity: 1 })
  .wait(120)
  .animate(element, { transform: 'translateY(0)' });

await sequence.play();
motion.dispose();

import React, { useRef, useState } from 'react';
import {
  animate,
  motion as Motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import profileImg from '../assets/profile.webp';

const Cocard = () => {
  const stageRef = useRef(null);
  const dragged = useRef(false);
  const pointer = useRef(null);
  const keyboardReleaseTimer = useRef(null);
  const [stageSize, setStageSize] = useState({ width: 250, height: 312 });
  const [isFlipped, setIsFlipped] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const x = dragX;
  const y = dragY;

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setStageSize({ width, height });
    });
    observer.observe(stage);
    return () => {
      observer.disconnect();
      window.clearTimeout(keyboardReleaseTimer.current);
    };
  }, []);

  const top = stageSize.height * 0.18;
  const cardHeight = Math.max(130, stageSize.height - top - 4);
  const cardWidth = Math.min(stageSize.width - 12, cardHeight * 0.78);
  const left = (stageSize.width - cardWidth) / 2;
  const dragRotation = useTransform([x, y], ([dragOffsetX, dragOffsetY]) => (
    Math.max(-14, Math.min(14, dragOffsetX * 0.1 - dragOffsetY * 0.035))
  ));
  const springRotation = useSpring(dragRotation, { stiffness: 105, damping: 8, mass: 1.1 });
  const rotation = prefersReducedMotion ? dragRotation : springRotation;
  const cord = useTransform([x, y, rotation], ([dragOffsetX, dragOffsetY, angle]) => {
    const anchorX = stageSize.width * 0.5;
    const anchorY = 0;
    const radians = (angle * Math.PI) / 180;
    const centerX = left + cardWidth / 2 + dragOffsetX;
    const centerY = top + cardHeight / 2 + dragOffsetY;
    const pinRadius = cardHeight / 2 - 2;
    const endX = centerX + Math.sin(radians) * pinRadius;
    const endY = centerY - Math.cos(radians) * pinRadius;
    const deltaX = endX - anchorX;
    const deltaY = endY - anchorY;
    const bend = Math.sign(deltaY || 1) * Math.min(Math.hypot(deltaX, deltaY) * 0.24, 72);
    const controlOneX = anchorX + deltaX * 0.2;
    const controlTwoX = endX - deltaX * 0.2;
    return `M ${anchorX} ${anchorY} C ${controlOneX} ${anchorY + bend}, ${controlTwoX} ${endY - bend}, ${endX} ${endY}`;
  });

  const returnToHang = (velocityX = 0, velocityY = 0) => {
    if (prefersReducedMotion) {
      dragX.set(0);
      dragY.set(0);
      return;
    }

    const spring = { type: 'spring', stiffness: 220, damping: 14, mass: 0.6 };
    const clampVelocity = (velocity) => Math.max(-320, Math.min(320, velocity));
    animate(dragX, 0, { ...spring, velocity: clampVelocity(velocityX * 0.32) });
    animate(dragY, 0, { ...spring, velocity: clampVelocity(velocityY * 0.32 - 24) });
  };

  const handlePointerDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    dragX.stop();
    dragY.stop();
    pointer.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: dragX.get(),
      originY: dragY.get(),
      lastX: event.clientX,
      lastY: event.clientY,
      lastTime: event.timeStamp,
      velocityX: 0,
      velocityY: 0,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const activePointer = pointer.current;
    if (!activePointer || activePointer.id !== event.pointerId) return;

    const offsetX = event.clientX - activePointer.startX;
    const offsetY = event.clientY - activePointer.startY;
    if (Math.hypot(offsetX, offsetY) > 5) {
      activePointer.moved = true;
      dragged.current = true;
    }

    dragX.set(activePointer.originX + offsetX);
    dragY.set(activePointer.originY + offsetY);

    const elapsed = Math.max(1, event.timeStamp - activePointer.lastTime);
    activePointer.velocityX = ((event.clientX - activePointer.lastX) / elapsed) * 1000;
    activePointer.velocityY = ((event.clientY - activePointer.lastY) / elapsed) * 1000;
    activePointer.lastX = event.clientX;
    activePointer.lastY = event.clientY;
    activePointer.lastTime = event.timeStamp;
  };

  const handlePointerUp = (event) => {
    const activePointer = pointer.current;
    if (!activePointer || activePointer.id !== event.pointerId) return;

    pointer.current = null;
    const pullDistance = Math.hypot(
      event.clientX - activePointer.startX,
      event.clientY - activePointer.startY,
    );
    const flickSpeed = Math.hypot(activePointer.velocityX, activePointer.velocityY);
    if (activePointer.moved && (pullDistance > 90 || flickSpeed > 720)) {
      setIsFlipped((flipped) => !flipped);
    }
    returnToHang(activePointer.velocityX, activePointer.velocityY);
    if (activePointer.moved) {
      window.setTimeout(() => {
        dragged.current = false;
      }, 240);
    }
  };

  const handlePointerCancel = () => {
    const activePointer = pointer.current;
    if (!activePointer) return;
    pointer.current = null;
    returnToHang(activePointer.velocityX, activePointer.velocityY);
    window.setTimeout(() => {
      dragged.current = false;
    }, 240);
  };

  const handleKeyDown = (event) => {
    const step = event.shiftKey ? 28 : 14;
    if (event.key === 'ArrowLeft') dragX.set(dragX.get() - step);
    else if (event.key === 'ArrowRight') dragX.set(dragX.get() + step);
    else if (event.key === 'ArrowUp') dragY.set(dragY.get() - step);
    else if (event.key === 'ArrowDown') dragY.set(dragY.get() + step);
    else return;
    event.preventDefault();
    window.clearTimeout(keyboardReleaseTimer.current);
    keyboardReleaseTimer.current = window.setTimeout(() => returnToHang(), 140);
  };

  const handleCardClick = () => {
    if (dragged.current) return;
    setIsFlipped((flipped) => !flipped);
  };

  return (
    <div className="portrait-stage" ref={stageRef}>
      <svg
        className="cocard-lanyard"
        viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
        aria-hidden="true"
      >
        <Motion.path className="lanyard-shadow" d={cord} />
        <Motion.path className="lanyard-weave" d={cord} />
      </svg>
      <Motion.div
        className="cocard-hanger"
        style={{ left, top, width: cardWidth, height: cardHeight, x, y, rotate: rotation }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onLostPointerCapture={handlePointerCancel}
      >
        <span className="cocard-eyelet" aria-hidden="true" />
        <Motion.button
          type="button"
          className="cocard-card"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={prefersReducedMotion
            ? { duration: 0.01 }
            : { type: 'spring', stiffness: 100, damping: 14, mass: 0.9 }}
          onClick={handleCardClick}
          onKeyDown={handleKeyDown}
          aria-label={isFlipped
            ? 'Bagian belakang cocard. Klik untuk melihat foto.'
            : 'Foto Farhan pada cocard. Tarik dan lepas untuk mengayunkan kartu, klik untuk membalik.'}
          aria-pressed={isFlipped}
        >
          <span className="cocard-face cocard-front">
            <img className="cocard-photo" src={profileImg} alt="" draggable="false" />
            <span className="cocard-photo-shade" />
            <span className="cocard-topline">
              <span className="cocard-monogram">FK</span>
              <span className="cocard-org">PERSONAL ID <i>·</i> 01</span>
            </span>
            <span className="cocard-front-copy">
              <span className="cocard-name">Farhan Kurnia</span>
              <span className="cocard-role">Project Manager</span>
            </span>
            <span className="cocard-bottomline">
              <span>Yogyakarta, Indonesia</span>
              <span className="cocard-mark">BSI / UII</span>
            </span>
          </span>
          <span className="cocard-face cocard-back">
            <span className="cocard-backtop">
              <span className="cocard-monogram">FK</span>
              <span className="cocard-org">FIELD NOTES <i>·</i> 001</span>
            </span>
            <span className="cocard-back-name">Farhan<br />Kurnia.</span>
            <span className="cocard-back-rule" />
            <span className="cocard-back-role">Software Engineer</span>
            <span className="cocard-back-stack">GO <i>·</i> APIS <i>·</i> SYSTEMS</span>
            <span className="cocard-backbottom">
              <span>Made to solve<br />real problems.</span>
              <span className="cocard-back-seal">FK<br />YK</span>
            </span>
          </span>
        </Motion.button>
      </Motion.div>
      <span className="cocard-instruction">Pull, then let go ↗</span>
    </div>
  );
};

export default Cocard;

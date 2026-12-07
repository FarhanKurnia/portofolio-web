import { useEffect, useRef } from 'react';

const HeroScene = () => {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let cancelled = false;
    let disposeScene = () => {};
    import('./threeScene.js').then(({ createScene }) => {
      if (!cancelled) disposeScene = createScene(host);
    });

    return () => {
      cancelled = true;
      disposeScene();
    };
  }, []);

  return <div ref={hostRef} className="scene-host" />;
};

export default HeroScene;

'use client';

import Iridescence from '../components/Iridescence';
import MetaBalls from '../components/MetaBalls';
import QuestionnaireForm from '../components/QuestionnaireForm';

export default function Home() {
  return (
    <main className="relative min-h-[100dvh] overflow-hidden flex items-center justify-center px-4 py-6">
      <div className="absolute inset-0 z-0">
        <Iridescence
          color={[0.5, 0.6, 0.8]}
          mouseReact
          amplitude={0.1}
          speed={1}
        />
      </div>

      <MetaBalls
        color="#ffffff"
        cursorBallColor="#ffffff"
        cursorBallSize={1.5}
        ballCount={10}
        animationSize={20}
        enableMouseInteraction
        enableTransparency
        hoverSmoothness={0.15}
        clumpFactor={1}
        speed={0.3}
      />

      <div className="relative z-10 w-full flex justify-center">
        <QuestionnaireForm />
      </div>
    </main>
  );
}
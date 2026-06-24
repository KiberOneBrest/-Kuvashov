'use client';

import Iridescence from '../components/Iridescence';
import MetaBalls from '../components/MetaBalls';
import QuestionnaireForm from '../components/QuestionnaireForm';

export default function Home() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">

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
        cursorBallSize={2}
        ballCount={15}
        animationSize={30}
        enableMouseInteraction
        enableTransparency
        hoverSmoothness={0.15}
        clumpFactor={1}
        speed={0.3}
      />

      <div className="relative z-10 px-4">
        <QuestionnaireForm />
      </div>

    </main>
  );
}
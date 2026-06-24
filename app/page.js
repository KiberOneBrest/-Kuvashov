'use client';

import Iridescence from '../components/Iridescence';
import MetaBalls from '../components/MetaBalls';
import QuestionnaireForm from '../components/QuestionnaireForm';

export default function Home() {
  return (
    <main className="relative min-h-[100dvh] overflow-hidden flex items-center justify-center px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10">
      {/* Фоновые эффекты – они под формой, и мышь должна до них доходить */}
      <div className="absolute inset-0 z-0">
        <Iridescence
          color={[0.5, 0.6, 0.8]}
          mouseReact
          amplitude={0.1}
          speed={1}
        />
      </div>

      {/* MetaBalls – теперь реагируют на мышь, так как на контейнере нет pointer-events-none */}
      <div className="absolute inset-0 z-0">
        <MetaBalls
          color="#ffffff"
          cursorBallColor="#ffffff"
          cursorBallSize={1.5}
          ballCount={10}
          animationSize={20}
          enableMouseInteraction={true}   // ← включаем реакцию на мышь
          enableTransparency
          hoverSmoothness={0.15}
          clumpFactor={1}
          speed={0.3}
        />
      </div>

      {/* Контейнер формы – пропускает события мыши сквозь себя, но дочерние элементы остаются активными */}
      <div className="relative z-10 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto pointer-events-none">
        {/* Все интерактивные элементы внутри формы получают pointer-events-auto */}
        <div className="pointer-events-auto">
          <QuestionnaireForm />
        </div>
      </div>
    </main>
  );
}
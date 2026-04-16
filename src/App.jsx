import { useEffect, useRef, useState } from 'react';
import './App.css';
import exilir from './assets/exilir.png';
import popup from './assets/popup.png';
import man from './assets/man.png';
import bg2 from './assets/bg2.png';
import pine from './assets/pine.png';
import path from './assets/path.png';
import warrior from './assets/warrior.png';
import monster from './assets/monster.png';
import finalImage from './assets/finalImage.png';

function App() {
  const [scrollStage, setScrollStage] = useState(0);
  const [currentPage, setCurrentPage] = useState('main');
  const [showExilir, setShowExilir] = useState(false);
  const [startMonster, setStartMonster] = useState(false);
  const [startWarrior, setStartWarrior] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (scrollStage === 2) {
      const timer = setTimeout(() => setShowExilir(true), 700);
      return () => clearTimeout(timer);
    } else {
      setShowExilir(false);
    }
  }, [scrollStage]);

  useEffect(() => {
    let debounce = false;

    const handleWheel = (e) => {
      if (debounce) return;
      debounce = true;
      setTimeout(() => (debounce = false), 600);

      if (currentPage === 'main') {
        setScrollStage((prev) => {
          const direction = e.deltaY > 0 ? 'down' : 'up';
          let next = prev;

          if (direction === 'down') next = Math.min(prev + 1, 3);
          else next = Math.max(prev - 1, 0);

          if (prev === 2 && direction === 'down') {
            setTimeout(() => setScrollStage(1), 200);
            setTimeout(() => setScrollStage(0), 500);
            setTimeout(() => {
              document.querySelector('.next-page')?.scrollIntoView({ behavior: 'smooth' });
              setCurrentPage('next');
            }, 800);
            return prev;
          }

          return next;
        });
      } else if (currentPage === 'next') {
        if (e.deltaY < 0) {
          setCurrentPage('main');
          setTimeout(() => {
            document.querySelector('.bg-section')?.scrollIntoView({ behavior: 'smooth' });
            setScrollStage(2); 
            setShowExilir(true); 
          }, 500);
        }
      }
    };

    const wrapper = wrapperRef.current;
    wrapper?.addEventListener('wheel', handleWheel);
    return () => wrapper?.removeEventListener('wheel', handleWheel);
  }, [currentPage]);

  useEffect(() => {
    let monsterTimer, resetTimer;

    if (currentPage === 'next') {
      const loopAnimation = () => {
        setStartMonster(true);
        monsterTimer = setTimeout(() => {
          setStartWarrior(true);
        }, 1500); 

        resetTimer = setTimeout(() => {
          setStartMonster(false);
          setStartWarrior(false);
          setTimeout(loopAnimation, 1000); 
        }, 4000);
      };

      loopAnimation();
    }

    return () => {
      clearTimeout(monsterTimer);
      clearTimeout(resetTimer);
    };
  }, [currentPage]);

  return (
    <div className="scroll-wrapper" ref={wrapperRef}>
    
      <div className={`bg-section ${scrollStage >= 1 ? 'bg-animate' : ''}`}>
        <img
          src={exilir}
          alt="Exilir"
          className={`center-image ${showExilir ? 'show-exilir' : 'hide-exilir'}`}
        />
        <img
          src={popup}
          alt="Popup"
          className={`popup-image ${scrollStage >= 1 ? 'show-popup' : 'hide-popup'}`}
        />
        <img
          src={man}
          alt="Man"
          className={`man-image ${scrollStage >= 2 ? 'show-man' : 'hide-man'}`}
        />
      </div>

      <section className="next-page">
        <div className="parallax-scene">
          <img src={bg2} className="bg2" />

          <div className="pine">
            <img src={pine} className="pine-img" />
            <img src={pine} className="pine-img" />
          </div>

          <div className="path">
            <img src={path} className="path-img" />
            <img src={path} className="path-img" />
          </div>

          <img
            src={monster}
            alt="Monster"
            className={`monster-run ${startMonster ? 'start-monster' : ''}`}
            style={{
              position: 'absolute',
              bottom: '12%',
              left: '10vw',
              height: '12vh',
            }}
          />
          <img
            src={warrior}
            alt="Warrior"
            className={`warrior-run ${startWarrior ? 'start-warrior' : ''}`}
            style={{
              position: 'absolute',
              bottom: '12%',
              left: '20vw',
              height: '12vh',
            }}
          />
        </div>
      </section>
    </div>
  );
}

export default App;

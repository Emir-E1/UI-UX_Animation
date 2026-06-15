import { motion } from "motion/react";
import ReactionBar from "./components/ReactionBar";

const boxAnimation = {
  hidden: {
    opacity: 0,
    y: -100,
  },
  visible: {
    opacity: 100,
    y: 0,
    transition: 1,
  },
};

function App() {
  return (
    <div className="flex flex-col gap-4 h-screen  justify-center items-center bg-slate-200">
      <ReactionBar>
        <motion.button
          className="p-4 h-16 w-16 rounded-full text-4xl flex justify-center items-center cursor-pointer border-2 border-stone-300 drop-shadow-stone-300 bg-stone-200"
          whileHover={{
            scale: 0.8,
          }}
          onClick={() => {}}
        >
          <picture>
            <source
              srcset="https://fonts.gstatic.com/s/e/notoemoji/latest/1f914/512.webp"
              type="image/webp"
            />
            <img
              src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f914/512.gif"
              alt="🤔"
              width="32"
              height="32"
            />
          </picture>
        </motion.button>
      </ReactionBar>
    </div>
  );
}

export default App;

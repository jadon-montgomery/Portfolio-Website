import React from "react";
import Section from "../../../components/Section";

const MemoryStates = () => {
  return (
    <div className="flex flex-col justify-center items-center h-auto w-screen">
      <Section className="min-w-screen flex flex-col justify-center items-center gap-6 bg-[url('/RebirthLifeBG.png')] bg-no-repeat bg-center bg-cover text-gray-200 w-full">
        <h1 className="mt-24 text-black">Memory States</h1>
        <div className="w-[90%] flex flex-col xl:grid xl:grid-cols-3 gap-12 py-12 px-6 grid-rows-2 h-full justify-center items-center">
          <div className="flex flex-col justify-center items-center gap-6">
            <h2 className="text-black text-2xl md:text-4xl! lg:text-2xl!">
              Nostalgia
            </h2>
            <img
              src="/Nostalgia.png"
              className="w-[50%] sm:w-[40%] md:w-[30%] xl:w-[50%]"
            ></img>

            <p className="font-medium lg:mb-8 text-[1.2rem] sm:text-[1.2rem]! text-center! lg:text-lg! w-[30ch] mx-auto mb-6 text-black">
              Feelings of nostalgia arise as you relive the classic rhythm
              gameplay you know and love. Nostalgia is filled with tap and hold
              notes as far as the eye can see.
            </p>
          </div>

          <div className="flex flex-col justify-center items-center gap-6">
            <h2 className="text-black text-2xl md:text-4xl! lg:text-2xl!">
              Euphoria
            </h2>
            <img
              src="/Euphoria.png"
              className="w-[50%] sm:w-[40%] md:w-[30%] xl:w-[50%]"
            ></img>

            <p className="font-medium text-[1.2rem] sm:text-[1.2rem]! md:text-2xl! text-center lg:mb-8 lg:text-lg! w-[30ch] mx-auto mb-6 text-black">
              Excitement builds as Tap and Hold notes flood the map! Keep an eye
              out — Double Tap notes might make a surprise appearance too...
            </p>
          </div>

          <div className="flex flex-col justify-center items-center gap-6">
            <h2 className="text-black text-2xl md:text-4xl! lg:text-2xl!">
              Bliss
            </h2>
            <img
              src="/Bliss.png"
              className="w-[50%] sm:w-[40%] md:w-[30%] xl:w-[50%]"
            ></img>

            <p className="font-medium w-[30ch] text-[1.2rem] sm:text-[1.2rem]! md:text-2xl! text-center lg:text-lg! mx-auto mb-6 text-black lg:mb-8">
              Bliss is unmatched — just pure satisfaction as you glide through
              streams of only Hold and Slide notes.
            </p>
          </div>

          <div className="flex flex-col justify-center items-center gap-6">
            <h2 className="text-black text-2xl md:text-4xl! lg:text-2xl!">
              Fracture
            </h2>
            <img
              src="/Fracture.png"
              className="w-[50%] sm:w-[40%] md:w-[30%] xl:w-[50%]"
            ></img>

            <p className="font-medium w-[30ch] text-[1.2rem] sm:text-[1.2rem]! md:text-2xl! text-center lg:text-lg! mx-auto mb-6 text-black lg:mb-8">
              Put on your game face — Fracture cranks the difficulty up a notch
              (or two).
            </p>
          </div>
          <div className="flex flex-col justify-center items-center gap-6">
            <h2 className="text-black text-2xl md:text-4xl! lg:text-2xl!">
              Paradox
            </h2>
            <img
              src="/Paradox.png"
              className="w-[50%] sm:w-[40%] md:w-[30%] xl:w-[50%]"
            ></img>

            <p className="font-medium w-[30ch] text-[1.2rem] sm:text-[1.2rem]! md:text-2xl! text-center lg:text-lg! mx-auto mb-6 text-black lg:mb-8">
              Paradox throws your game into chaos! Carefully navigate through
              streams of forgotten notes to keep your score intact.
            </p>
          </div>

          <div className="flex flex-col justify-center items-center gap-6">
            <h2 className="text-black text-2xl md:text-4xl! lg:text-2xl!">
              Confusion
            </h2>
            <img
              src="/Confusion.png"
              className="w-[50%] sm:w-[40%] md:w-[30%] xl:w-[50%]"
            ></img>

            <p className="font-medium w-[30ch] text-[1.2rem] sm:text-[1.2rem]! md:text-2xl! text-center lg:text-lg! mx-auto mb-6 text-black lg:mb-8">
              Confusion tosses the rules aside — like a surprise party, you
              never know what’s coming next.
            </p>
          </div>
        </div>
      </Section>
      <div className="h-0.5 w-full bg-white z-3"></div>
    </div>
  );
};

export default MemoryStates;

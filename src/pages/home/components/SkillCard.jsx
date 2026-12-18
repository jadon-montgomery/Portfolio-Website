const SkillCard = ({ iconClass, sourceLink }) => {
  return (
    //Make these draggable within the section (website within the website)
    <button
      onClick={() => (window.location.href = sourceLink)}
      className="flex justify-center items-center w-full h-full bg-home-bg-primary hover:-translate-y-2 transition duration-200"
    >
      <i
        className={`${iconClass} hover:cursor-pointer hover:text-home-accent-primary p-7 border-2 text-6xl rounded-3xl! text-white hover:scale-[105%]`}
      />
    </button>
  );
};

export default SkillCard;

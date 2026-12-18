import resume from "/JadonMResume.pdf";

const DownloadResumeButton = () => {
  // const resume = "/JadonMResume.pdf";
  function downloadResume(url) {
    const fileName = "Jadon Montgomery 2026 Resume";
    const aTag = document.createElement("a");
    aTag.href = resume;
    aTag.setAttribute("download", fileName);
    document.body.appendChild(aTag);
    aTag.click();
    aTag.remove();
  }
  return (
    <button
      onClick={downloadResume}
      className="font-primary tracking-widest mt-6 lg:mt-2 p-6 lg:scale-80 scale-100 hover:scale-105 cursor-pointer text-center flex lg:hover:scale-[85%] hover:shadow-[0_0_20px_var(--color-home-accent-primary)]/80 items-center duration-200 transition justify-center hover:bg-white hover:text-home-accent-primary  border-white border-2 text-white rounded-2xl"
    >
      Download Resume
    </button>
  );
};

export default DownloadResumeButton;

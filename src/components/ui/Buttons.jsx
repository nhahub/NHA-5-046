function Buttons({ btnTitle, btnStyle, icon }) {
  return (
    <button
      className={`${btnStyle} bg-(image:--navy-blue-gradient) text-(--color-surface) flex items-center justify-center gap-7 font-semibold rounded-lg cursor-pointer hover:brightness-120 hover:shadow-md hover:scale-100.9 transition duration-200 ease-out`}
    >
      {btnTitle}
      {icon ? <img src={icon} alt="button icon" className="h-3.5" /> : null}
    </button>
  );
}

export default Buttons;

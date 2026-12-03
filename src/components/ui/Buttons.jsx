import { Link } from 'react-router-dom';

// The navy gradient button of Home. The arrow icon points the other way in Arabic.
const GRADIENT =
  'flex cursor-pointer items-center justify-center gap-7 rounded-lg bg-(image:--navy-blue-gradient) font-semibold text-surface transition duration-200 ease-out hover:text-surface hover:brightness-120';

/** Home's gradient button. Pass `to` for a link (navigation), otherwise it is a <button>. */
function Buttons({ btnTitle, btnStyle, icon, to }) {
  const classes = `${btnStyle} ${GRADIENT}`;
  const content = (
    <>
      {btnTitle}
      {icon ? <img src={icon} alt="" className="h-3.5 rtl:-scale-x-100" /> : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {content}
    </button>
  );
}

export default Buttons;

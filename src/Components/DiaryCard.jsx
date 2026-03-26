export default function DiaryCard({ DiaryProps }) {
  return (
    <>
      {/* <div className="card lg:card-side  bg-base-100 shadow-sm "> */}
      <div className="card flex-row">
        <figure>
          <img
            width="50%"
            src="https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
            alt="Album"
          />
        </figure>
        <div className="test">
          <h2 className="test">🖋️Date: 12.01.2025</h2>
          <p>Title: Click the button to listen on Spotiwhy app.</p>
          <div className="test">
            <button className="">Listen</button>
          </div>
        </div>
      </div>
    </>
  );
}
